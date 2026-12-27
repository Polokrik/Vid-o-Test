"""Finition d'une couche de décor : « peint:n » la repeint par touches de pinceau (de n pixels à n/4), « flou:n » la floute."""
import sys, numpy as np, cv2
f, mode = sys.argv[1:3]; nom, n = mode.split(':'); n = float(n); cv2.setNumThreads(1)
im = cv2.imread(f, cv2.IMREAD_UNCHANGED).astype(np.float32) / 255; im = im if im.shape[2] == 4 else np.dstack([im, np.ones(im.shape[:2], np.float32)]); a = im[..., 3:]; pre = im[..., :3] * a
if nom == 'flou':
    b = cv2.GaussianBlur(np.dstack([pre, a]), (0, 0), n); A = b[..., 3:]; out = np.dstack([b[..., :3] / np.maximum(A, 1e-4), A])
else:
    # la couleur déborde un peu sous le bord, pour que les touches ne ramassent pas de noir
    g = cv2.GaussianBlur(np.dstack([pre, a]), (0, 0), n * .8); etendu = np.where(a > .98, im[..., :3], g[..., :3] / np.maximum(g[..., 3:], 1e-3)); plein = np.clip(etendu * a + (g[..., :3] / np.maximum(g[..., 3:], 1e-3)) * (1 - a), 0, 1).astype(np.float32)
    r = np.random.default_rng(5); H, W = a.shape[:2]; toile = cv2.GaussianBlur(plein, (0, 0), n); vis = cv2.dilate(a[..., 0], np.ones((9, 9))) > .05
    gris = cv2.cvtColor(plein, cv2.COLOR_BGR2GRAY); gx, gy = cv2.Sobel(gris, cv2.CV_32F, 1, 0), cv2.Sobel(gris, cv2.CV_32F, 0, 1)
    for t, seuil in ((n, 0), (n * .55, .035), (n * .3, .05), (max(n * .17, 1.6), .075)):
        ref = cv2.GaussianBlur(plein, (0, 0), max(t * .28, .5)); s = max(t * 1.2, 2); J = [cv2.GaussianBlur(q, (0, 0), s) for q in (gx * gx, gy * gy, gx * gy)]; ang = .5 * np.arctan2(2 * J[2], J[0] - J[1]) + np.pi / 2; force = np.hypot(J[0] - J[1], 2 * J[2])
        pas = max(t * .62, 1.7); X, Y = np.meshgrid(np.arange(0, W, pas), np.arange(0, H, pas)); X = np.clip(X + r.uniform(-pas, pas, X.shape) * .6, 0, W - 1).ravel(); Y = np.clip(Y + r.uniform(-pas, pas, Y.shape) * .6, 0, H - 1).ravel(); xi, yi = X.astype(int), Y.astype(int); ok = vis[yi, xi]
        if seuil: ok &= np.abs(cv2.GaussianBlur(np.abs(toile - ref).max(-1), (0, 0), max(t * .35, .6)))[yi, xi] > seuil
        o = r.permutation(np.flatnonzero(ok)); X, Y, xi, yi = X[o], Y[o], xi[o], yi[o]; C = np.clip(ref[yi, xi] * (1 + r.normal(0, .035, (len(o), 1))) + r.normal(0, .008, (len(o), 3)), 0, 1); A = np.where(force[yi, xi] > 2e-5, ang[yi, xi], .35) + r.normal(0, .16, len(o)); L = t * r.uniform(.8, 1.7, len(o)); dx, dy = np.cos(A) * L / 2, np.sin(A) * L / 2
        P = np.round(np.stack([X - dx, Y - dy, X + dx, Y + dy], 1) * 8).astype(int).tolist(); C = C.astype(float).tolist(); e = max(1, round(t * .62)); toile = toile.copy()
        for (x0, y0, x1, y1), c in zip(P, C): cv2.line(toile, (x0, y0), (x1, y1), c, e, cv2.LINE_AA, 3)
    # le bord suit le pinceau : il ondule un peu
    q = lambda g: cv2.GaussianBlur(np.random.default_rng(g).standard_normal((H, W)).astype(np.float32), (0, 0), n * .5) * n * .5
    mx, my = np.meshgrid(np.arange(W, dtype=np.float32), np.arange(H, dtype=np.float32)); A2 = cv2.remap(a[..., 0], mx + np.clip(q(1) * 3, -5, 5), my + np.clip(q(2) * 3, -5, 5), cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE); out = np.dstack([toile * .9 + plein * .1, A2])
cv2.imwrite(f, (np.clip(out, 0, 1) * 255 + .5).astype(np.uint8), [cv2.IMWRITE_PNG_COMPRESSION, 4])
