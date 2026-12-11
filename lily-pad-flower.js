// Asset: lily_pad_flower | Pack: nature | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi floating lily pad diorama with layered lotus bloom, veins, bud & dewdrops.

export const meta = {
    id: 'lily_pad_flower',
    name: 'Lily Pad Flower',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ground_scatter', 'pond_foliage', 'bioluminescent_night', 'equippable_sockets'],
    sceneTags: ['lily_pad', 'lotus', 'water_lily', 'flower', 'pond', 'nature', 'foliage', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'lotus_blush', options: ['lotus_blush', 'golden_sun', 'jade_moon'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        padRadius: { type: 'number', group: 'proportion', default: 0.52, min: 0.40, max: 0.64, step: 0.06 },
        bloomTier: { type: 'select', group: 'structure', default: 'full_bloom', options: ['bud_cluster', 'full_bloom', 'grand_lotus'] },
        hasDewAndBud: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Blush Lotus', values: { colorway: 'lotus_blush', accentColor: '', padRadius: 0.52, bloomTier: 'full_bloom', hasDewAndBud: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Young Pond Bud', values: { colorway: 'lotus_blush', accentColor: '', padRadius: 0.40, bloomTier: 'bud_cluster', hasDewAndBud: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Sun Lotus', values: { colorway: 'golden_sun', accentColor: '', padRadius: 0.64, bloomTier: 'grand_lotus', hasDewAndBud: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Moonlit Jade Bloom', values: { colorway: 'jade_moon', accentColor: '#00E5FF', padRadius: 0.52, bloomTier: 'full_bloom', hasDewAndBud: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Wide Golden Crown', values: { colorway: 'golden_sun', accentColor: '#FF9E2C', padRadius: 0.58, bloomTier: 'grand_lotus', hasDewAndBud: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['pond_stepping_stones', 'weeping_willow_tree', 'cattail_reed_clump', 'mossy_koi_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeBeveledExtrude, makeLatheProfile, makeLoftSurface,
        makeTaperedTube, makeSmoothBlob, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['lotus_blush', 'golden_sun', 'jade_moon'], 'lotus_blush');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const padRadius = clamp(options.padRadius, 0.40, 0.64, 0.52);
    const bloomTier = pick(options.bloomTier, ['bud_cluster', 'full_bloom', 'grand_lotus'], 'full_bloom');
    const hasDewAndBud = options.hasDewAndBud !== undefined ? Boolean(options.hasDewAndBud) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, padRadius, bloomTier, hasDewAndBud, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        lotus_blush: { pad: '#48A246', vein: '#7ED058', petalOuter: '#F27FA8', petalInner: '#FFE4EE', water: '#2A7B8E', pod: '#D8A842', glow: '#FFB838' },
        golden_sun: { pad: '#52A842', vein: '#94D654', petalOuter: '#F4A93B', petalInner: '#FFF1C2', water: '#257082', pod: '#C9892E', glow: '#FF9E2C' },
        jade_moon: { pad: '#2E8C66', vein: '#64D0A0', petalOuter: '#9CE8D8', petalInner: '#E8FFF9', water: '#1E5A78', pod: '#D2C264', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.lotus_blush;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rMainPad = padRadius * S;
    const rPond = rMainPad * 1.44;
    const pondH = 0.042 * S;
    const padH = 0.044 * S;
    const satPadH = 0.036 * S;
    const rSatL = rMainPad * 0.46;
    const rSatR = rMainPad * 0.38;
    const flowerX = -rMainPad * 0.08;
    const flowerZ = -rMainPad * 0.06;
    const padTopY = pondH + padH - 0.012 * S;
    const flowerH = (bloomTier === 'grand_lotus' ? 0.28 : bloomTier === 'full_bloom' ? 0.24 : 0.19) * S;

    const L = strictLayout({
        S, rMainPad, rPond, pondH, padH, satPadH, rSatL, rSatR,
        flowerX, flowerZ, padTopY, flowerH,
        satLX: rMainPad * 0.86, satLZ: rMainPad * 0.44, satLY: pondH + satPadH * 0.5 - 0.008 * S,
        satRX: -rMainPad * 0.88, satRZ: -rMainPad * 0.36, satRY: pondH + satPadH * 0.5 - 0.012 * S,
        pebbleX: -rMainPad * 0.80, pebbleZ: rMainPad * 0.62, rPebble: 0.095 * S,
        rPod: 0.062 * S, podH: 0.072 * S
    });

    const matPad = makeMat('mat_lily_pad', 'primary_surface', { color: pal.pad, roughness: 0.46, metalness: 0.04, aoBottom: 0.68, aoTop: 1.02 });
    const matVein = makeMat('mat_lily_vein', 'secondary_trim', { color: pal.vein, roughness: 0.56, metalness: 0.02 });
    const matPetalOuter = makeMat('mat_petal_outer', 'organic_skin', { color: pal.petalOuter, roughness: 0.42, metalness: 0.02, aoBottom: 0.72, aoTop: 1.04 });
    const matPetalInner = makeMat('mat_petal_inner', 'cloth_accent', { color: pal.petalInner, roughness: 0.48, metalness: 0.02, aoBottom: 0.76, aoTop: 1.04 });
    const matWater = makeMat('mat_pond_water', 'glass_clear', { color: pal.water, roughness: 0.12, metalness: 0.14, clearcoat: 0.85, clearcoatRoughness: 0.10 });
    const matDew = makeMat('mat_dewdrop', 'glass_clear', { color: '#D8F6FF', roughness: 0.08, metalness: 0.10, transparent: true, opacity: 0.74, depthWrite: false });
    const matPebble = makeMat('mat_pond_pebble', 'stone_mineral', { color: '#6D767E', roughness: 0.88, metalness: 0.02, microKind: 'stone' });
    const matPod = makeMat('mat_seed_pod', 'wood_natural', { color: pal.pod, roughness: 0.68, metalness: 0.04 });
    const matGlow = makeMat('mat_pollen_glow', 'emissive_core', {
        color: glowHex, roughness: 0.18, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.lotus_blush;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_lily_pad) matByName.mat_lily_pad.color.set(p.pad);
        if (matByName.mat_lily_vein) matByName.mat_lily_vein.color.set(p.vein);
        if (matByName.mat_petal_outer) matByName.mat_petal_outer.color.set(p.petalOuter);
        if (matByName.mat_petal_inner) matByName.mat_petal_inner.color.set(p.petalInner);
        if (matByName.mat_pond_water) matByName.mat_pond_water.color.set(p.water);
        if (matByName.mat_seed_pod) matByName.mat_seed_pod.color.set(p.pod);
        if (matByName.mat_pollen_glow) {
            matByName.mat_pollen_glow.color.set(g);
            setDayEmissive(matByName.mat_pollen_glow, g, 0.18);
            setNightEmissive(matByName.mat_pollen_glow, g, 1.55);
        }
    });

    function makeNotchedPadPoints(radius, notchAngleRad, notchHalfDeg, segs) {
        const pts = [];
        const notchHalf = (notchHalfDeg * Math.PI) / 180;
        const startA = notchAngleRad + notchHalf;
        const spanA = Math.PI * 2 - notchHalf * 2;
        pts.push([Math.cos(notchAngleRad) * radius * 0.16, Math.sin(notchAngleRad) * radius * 0.16]);
        for (let i = 0; i <= segs; i++) {
            const t = i / segs;
            const a = startA + t * spanA;
            const scallop = 1 + 0.032 * Math.sin(a * 5 + 0.6) + 0.015 * Math.cos(a * 3);
            const taperEnd = Math.min(1, t * 7, (1 - t) * 7);
            const r = radius * scallop * (0.94 + 0.06 * taperEnd);
            pts.push([Math.cos(a) * r, Math.sin(a) * r]);
        }
        return pts;
    }

    function makeLotusPetalGeo(len, halfW, thick, cupDepth, curlOut) {
        const path = [
            [0, 0, 0],
            [0, len * 0.34, curlOut * 0.30],
            [0, len * 0.72, curlOut * 0.78],
            [0, len, curlOut]
        ];
        const cupProfile = [
            [-1.0, 0.25], [-0.65, -0.35], [0, -0.55], [0.65, -0.35],
            [1.0, 0.25], [0.55, 0.55], [0, 0.45], [-0.55, 0.55]
        ];
        const stations = [
            { t: 0.0, profile: cupProfile, scaleX: halfW * 0.46, scaleY: thick * 0.95 },
            { t: 0.36, profile: cupProfile, scaleX: halfW * 1.02, scaleY: thick * 1.15 + cupDepth * 0.35 },
            { t: 0.74, profile: cupProfile, scaleX: halfW * 0.84, scaleY: thick * 0.90 + cupDepth * 0.22 },
            { t: 1.0, profile: cupProfile, scaleX: halfW * 0.12, scaleY: thick * 0.38 }
        ];
        return makeLoftSurface(path, stations, {
            tubularSeg: 6, radialSeg: 8, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
        });
    }

    const pondBaseGeo = makeLatheProfile([
        [0, 0], [L.rPond * 0.92, 0], [L.rPond, L.pondH * 0.42],
        [L.rPond * 0.96, L.pondH], [L.rPond * 0.45, L.pondH * 0.96], [0, L.pondH * 0.96]
    ], 28);
    const pondBase = markNamedPart(makeMesh('pond_ripple_base', pondBaseGeo, matWater));
    animGroup.add(pondBase);

    const rippleRingGeo = makeLatheProfile([
        [0, 0.004 * S], [L.rPond * 0.74, 0.004 * S], [L.rPond * 0.78, L.pondH + 0.006 * S],
        [L.rPond * 0.70, L.pondH + 0.008 * S], [L.rPond * 0.62, L.pondH * 0.95], [0, L.pondH * 0.95]
    ], 24);
    const rippleRing = makeMesh('pond_ripple_ring', rippleRingGeo, matWater);
    animGroup.add(rippleRing);

    const mainPadPts = makeNotchedPadPoints(L.rMainPad, 0.58, 16, 26);
    const mainPadGeo = makeBeveledExtrude(mainPadPts, L.padH, 0.015 * S, { axis: 'y', cornerRadius: 0.025 * S, bevelSegments: 2 });
    const mainPad = markNamedPart(makeMesh('main_lily_pad', mainPadGeo, matPad));
    mainPad.position.set(0, L.pondH + L.padH * 0.5 - 0.012 * S, 0);
    animGroup.add(mainPad);

    const veinHubGeo = makeLatheProfile([
        [0, 0], [0.068 * S, 0], [0.062 * S, 0.018 * S], [0.028 * S, 0.026 * S], [0, 0.028 * S]
    ], 14);
    const veinHub = makeMesh('pad_vein_hub', veinHubGeo, matVein);
    veinHub.position.set(L.flowerX, L.padTopY - 0.006 * S, L.flowerZ);
    animGroup.add(veinHub);

    const veinAngles = [1.35, 2.25, 3.18, 4.12, 5.15, 6.02];
    for (let i = 0; i < veinAngles.length; i++) {
        const ang = veinAngles[i];
        const vLen = L.rMainPad * (0.76 + (i % 2) * 0.06);
        const midR = vLen * 0.52;
        const pts = [
            [L.flowerX + Math.cos(ang) * 0.04 * S, L.padTopY + 0.003 * S, L.flowerZ + Math.sin(ang) * 0.04 * S],
            [L.flowerX + Math.cos(ang + 0.05) * midR, L.padTopY + 0.006 * S, L.flowerZ + Math.sin(ang + 0.05) * midR],
            [L.flowerX + Math.cos(ang) * vLen, L.padTopY - 0.002 * S, L.flowerZ + Math.sin(ang) * vLen]
        ];
        const veinGeo = makeTaperedTube(pts, [0.012 * S, 0.008 * S, 0.0035 * S], 6, 6);
        animGroup.add(makeMesh(`pad_vein_${i}`, veinGeo, matVein));
    }

    const satLPts = makeNotchedPadPoints(L.rSatL, -1.85, 18, 18);
    const satLGeo = makeBeveledExtrude(satLPts, L.satPadH, 0.012 * S, { axis: 'y', cornerRadius: 0.018 * S, bevelSegments: 2 });
    const satPadL = markNamedPart(makeMesh('sat_lily_pad_l', satLGeo, matPad));
    satPadL.position.set(L.satLX, L.satLY, L.satLZ);
    satPadL.rotation.set(0.025, 0.12, -0.02);
    animGroup.add(satPadL);

    const satVeinDecalMat = makeCanvasDecal('mat_sat_pad_veins', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.44;
        const grad = ctx2d.createRadialGradient(cx, cy, rad * 0.08, cx, cy, rad);
        grad.addColorStop(0, 'rgba(154, 224, 110, 0.58)');
        grad.addColorStop(0.7, 'rgba(84, 178, 78, 0.16)');
        grad.addColorStop(1, 'rgba(42, 112, 48, 0.0)');
        ctx2d.fillStyle = grad;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = 'rgba(182, 240, 134, 0.72)';
        ctx2d.lineWidth = 6;
        ctx2d.lineCap = 'round';
        for (let k = 0; k < 7; k++) {
            const a = (k / 7) * Math.PI * 2 + 0.4;
            ctx2d.beginPath();
            ctx2d.moveTo(cx, cy);
            ctx2d.quadraticCurveTo(cx + Math.cos(a + 0.12) * rad * 0.5, cy + Math.sin(a + 0.12) * rad * 0.5, cx + Math.cos(a) * rad * 0.86, cy + Math.sin(a) * rad * 0.86);
            ctx2d.stroke();
        }
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.48, metalness: 0.02 });
    mountSurfaceDecal('sat_pad_l_vein_decal', satPadL, satVeinDecalMat, [L.rSatL * 1.44, L.rSatL * 1.44], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    if (bloomTier !== 'bud_cluster') {
        const satRPts = makeNotchedPadPoints(L.rSatR, 1.15, 20, 18);
        const satRGeo = makeBeveledExtrude(satRPts, L.satPadH, 0.011 * S, { axis: 'y', cornerRadius: 0.016 * S, bevelSegments: 2 });
        const satPadR = markNamedPart(makeMesh('sat_lily_pad_r', satRGeo, matPad));
        satPadR.position.set(L.satRX, L.satRY, L.satRZ);
        satPadR.rotation.set(-0.02, -0.18, 0.03);
        animGroup.add(satPadR);
    }

    const pebbleGeo = makeSmoothBlob(L.rPebble, { wSeg: 12, hSeg: 9, amp: 0.09, scaleX: 1.28, scaleY: 0.68, scaleZ: 1.06, seed: 17 });
    const pebble = markNamedPart(makeMesh('pond_pebble', pebbleGeo, matPebble));
    pebble.position.set(L.pebbleX, L.pondH + L.rPebble * 0.42, L.pebbleZ);
    pebble.rotation.y = 0.65;
    animGroup.add(pebble);

    const sepalGeo = makeLotusPetalGeo(0.145 * S, 0.046 * S, 0.014 * S, 0.016 * S, 0.105 * S);
    for (let i = 0; i < 5; i++) {
        const a = (i / 5) * Math.PI * 2 + 0.3;
        const sep = makeMesh(`flower_sepal_${i}`, sepalGeo, matPad);
        sep.position.set(L.flowerX + Math.cos(a) * 0.032 * S, L.padTopY - 0.012 * S, L.flowerZ + Math.sin(a) * 0.032 * S);
        sep.rotation.set(0, -a + Math.PI * 0.5, 0);
        sep.rotateX(0.68);
        animGroup.add(sep);
    }
    sepalGeo.dispose();

    const outerTilt = bloomTier === 'bud_cluster' ? 0.24 : bloomTier === 'full_bloom' ? 0.56 : 0.66;
    const outerLen = (bloomTier === 'bud_cluster' ? 0.19 : 0.23) * S;
    const outerPetalGeo = makeLotusPetalGeo(outerLen, 0.068 * S, 0.016 * S, 0.028 * S, 0.095 * S);
    for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        const p = makeMesh(`outer_petal_${i}`, outerPetalGeo, matPetalOuter);
        if (i === 0) markNamedPart(p);
        p.position.set(L.flowerX + Math.cos(a) * 0.036 * S, L.padTopY - 0.004 * S, L.flowerZ + Math.sin(a) * 0.036 * S);
        p.rotation.set(0, -a + Math.PI * 0.5, 0);
        p.rotateX(outerTilt + (rand() - 0.5) * 0.06);
        animGroup.add(p);
    }
    outerPetalGeo.dispose();

    if (bloomTier === 'full_bloom' || bloomTier === 'grand_lotus') {
        const midTilt = bloomTier === 'grand_lotus' ? 0.36 : 0.30;
        const midPetalGeo = makeLotusPetalGeo(0.215 * S, 0.058 * S, 0.014 * S, 0.026 * S, 0.072 * S);
        for (let i = 0; i < 6; i++) {
            const a = ((i + 0.5) / 6) * Math.PI * 2;
            const p = makeMesh(`mid_petal_${i}`, midPetalGeo, matPetalInner);
            if (i === 0) markNamedPart(p);
            p.position.set(L.flowerX + Math.cos(a) * 0.026 * S, L.padTopY + 0.006 * S, L.flowerZ + Math.sin(a) * 0.026 * S);
            p.rotation.set(0, -a + Math.PI * 0.5, 0);
            p.rotateX(midTilt + (rand() - 0.5) * 0.05);
            animGroup.add(p);
        }
        midPetalGeo.dispose();
    }

    if (bloomTier === 'grand_lotus') {
        const innerPetalGeo = makeLotusPetalGeo(0.185 * S, 0.048 * S, 0.012 * S, 0.024 * S, 0.044 * S);
        for (let i = 0; i < 5; i++) {
            const a = (i / 5) * Math.PI * 2 + 0.22;
            const p = makeMesh(`inner_petal_${i}`, innerPetalGeo, matPetalOuter);
            p.position.set(L.flowerX + Math.cos(a) * 0.018 * S, L.padTopY + 0.014 * S, L.flowerZ + Math.sin(a) * 0.018 * S);
            p.rotation.set(0, -a + Math.PI * 0.5, 0);
            p.rotateX(0.14 + (rand() - 0.5) * 0.04);
            animGroup.add(p);
        }
        innerPetalGeo.dispose();
    }

    const podGeo = makeLatheProfile([
        [0, 0], [L.rPod * 0.55, 0], [L.rPod * 0.86, L.podH * 0.45],
        [L.rPod, L.podH * 0.88], [L.rPod * 0.84, L.podH], [0, L.podH * 0.96]
    ], 16);
    const seedPod = markNamedPart(makeMesh('lotus_seed_pod', podGeo, matPod));
    seedPod.position.set(L.flowerX, L.padTopY + 0.004 * S, L.flowerZ);
    animGroup.add(seedPod);

    const stamenCount = bloomTier === 'bud_cluster' ? 6 : 8;
    const tipGeo = makeSmoothBlob(0.014 * S, { wSeg: 8, hSeg: 6, amp: 0.05, scaleX: 1.0, scaleY: 1.25, scaleZ: 1.0 });
    for (let i = 0; i < stamenCount; i++) {
        const a = (i / stamenCount) * Math.PI * 2;
        const rBase = L.rPod * 0.88;
        const rTip = L.rPod * 1.38;
        const tipY = L.padTopY + L.podH + 0.036 * S;
        const pts = [
            [L.flowerX + Math.cos(a) * rBase, L.padTopY + 0.022 * S, L.flowerZ + Math.sin(a) * rBase],
            [L.flowerX + Math.cos(a) * (rTip * 0.85), L.padTopY + L.podH * 0.82, L.flowerZ + Math.sin(a) * (rTip * 0.85)],
            [L.flowerX + Math.cos(a) * rTip, tipY, L.flowerZ + Math.sin(a) * rTip]
        ];
        const stemGeo = makeTaperedTube(pts, [0.006 * S, 0.0045 * S, 0.0035 * S], 5, 5);
        animGroup.add(makeMesh(`lotus_stamen_${i}`, stemGeo, matPod));
        const tip = makeMesh(`lotus_pollen_tip_${i}`, tipGeo, matGlow);
        tip.position.set(L.flowerX + Math.cos(a) * rTip, tipY + 0.006 * S, L.flowerZ + Math.sin(a) * rTip);
        animGroup.add(tip);
    }
    tipGeo.dispose();

    if (hasDewAndBud) {
        const budBaseX = L.rMainPad * 0.42;
        const budBaseZ = -L.rMainPad * 0.56;
        const budTopX = budBaseX + 0.08 * S;
        const budTopY = L.padTopY + 0.24 * S;
        const budTopZ = budBaseZ - 0.05 * S;
        const budStemGeo = makeTaperedTube([
            [budBaseX - 0.04 * S, L.pondH * 0.6, budBaseZ + 0.04 * S],
            [budBaseX + 0.02 * S, L.padTopY + 0.11 * S, budBaseZ - 0.01 * S],
            [budTopX, budTopY, budTopZ]
        ], [0.018 * S, 0.014 * S, 0.012 * S], 8, 7);
        animGroup.add(markNamedPart(makeMesh('side_bud_stem', budStemGeo, matPad)));

        const budBulbGeo = makeLatheProfile([
            [0, 0], [0.026 * S, 0.008 * S], [0.052 * S, 0.045 * S],
            [0.044 * S, 0.095 * S], [0.018 * S, 0.132 * S], [0, 0.145 * S]
        ], 14);
        const budBulb = markNamedPart(makeMesh('side_bud_bulb', budBulbGeo, matPetalOuter));
        budBulb.position.set(budTopX, budTopY - 0.012 * S, budTopZ);
        budBulb.rotation.set(-0.22, 0.4, -0.26);
        animGroup.add(budBulb);

        const budCalyxGeo = makeLatheProfile([
            [0, 0], [0.022 * S, 0.006 * S], [0.054 * S, 0.042 * S], [0.048 * S, 0.052 * S], [0, 0.045 * S]
        ], 12);
        const budCalyx = makeMesh('side_bud_calyx', budCalyxGeo, matVein);
        budCalyx.position.set(budTopX, budTopY - 0.014 * S, budTopZ);
        budCalyx.rotation.set(-0.22, 0.4, -0.26);
        animGroup.add(budCalyx);

        const dewSpecs = [
            [L.rMainPad * 0.44, L.padTopY + 0.011 * S, L.rMainPad * 0.18, 0.026 * S],
            [-L.rMainPad * 0.46, L.padTopY + 0.009 * S, -L.rMainPad * 0.26, 0.020 * S],
            [L.satLX - 0.05 * S, L.satLY + L.satPadH * 0.5 + 0.008 * S, L.satLZ + 0.04 * S, 0.018 * S]
        ];
        for (let i = 0; i < dewSpecs.length; i++) {
            const [dx, dy, dz, rDew] = dewSpecs[i];
            const dewGeo = makeSmoothBlob(rDew, { wSeg: 10, hSeg: 8, amp: 0.03, scaleX: 1.15, scaleY: 0.72, scaleZ: 1.08 });
            const dew = makeMesh(`dewdrop_${i}`, dewGeo, matDew, false);
            dew.position.set(dx, dy, dz);
            animGroup.add(dew);
        }
    }

    addSocket('tile_center', animGroup, [L.flowerX, L.padTopY + L.flowerH, L.flowerZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status', 'pickup'] });
    addSocket('front_entry', animGroup, [0, L.pondH, L.rPond + 0.05 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('familiar_perch', animGroup, [L.satLX, L.satLY + L.satPadH * 0.5, L.satLZ], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider(animGroup, { name: 'col_lily_pad_flower', type: 'box', parentNode: animGroup, layer: 'foliage' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}