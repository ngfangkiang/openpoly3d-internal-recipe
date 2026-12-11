// Asset: meadow_daisy | Pack: nature | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi meadow daisy cluster with curved stems, multi-petal bloom, calyx sepals, basal leaves, and optional companion bud & morning dewdrops.
export const meta = {
    id: 'meadow_daisy',
    name: 'Meadow Daisy',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['nature_scatter', 'bioluminescent_night', 'equippable_sockets'],
    sceneTags: ['flower', 'daisy', 'nature', 'meadow', 'botanical', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_meadow', options: ['classic_meadow', 'blush_pink', 'sunlit_gold', 'twilight_violet'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stemHeight: { type: 'number', group: 'proportion', default: 0.62, min: 0.42, max: 0.86, step: 0.04 },
        petalCount: { type: 'number', group: 'structure', default: 12, min: 8, max: 16, step: 2 },
        hasCompanionBudsAndDew: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Classic Meadow Daisy',
            values: { colorway: 'classic_meadow', accentColor: '', stemHeight: 0.62, petalCount: 12, hasCompanionBudsAndDew: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Petite Blush Sprout',
            values: { colorway: 'blush_pink', accentColor: '', stemHeight: 0.46, petalCount: 8, hasCompanionBudsAndDew: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Sunlit Bouquet',
            values: { colorway: 'sunlit_gold', accentColor: '', stemHeight: 0.82, petalCount: 16, hasCompanionBudsAndDew: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Moonlit Dew Daisy',
            values: { colorway: 'twilight_violet', accentColor: '#FFCE47', stemHeight: 0.66, petalCount: 12, hasCompanionBudsAndDew: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Tall Solitary Bloom',
            values: { colorway: 'classic_meadow', accentColor: '#FF9E2C', stemHeight: 0.74, petalCount: 14, hasCompanionBudsAndDew: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['meadow_tulip_cluster', 'garden_sunflower', 'mossy_stepping_stone', 'wooden_garden_planter'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeGroup, makeMat, makeMesh, makeLatheProfile, makeSmoothBlob,
        makeTaperedTube, makeLoftSurface, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_meadow', 'blush_pink', 'sunlit_gold', 'twilight_violet'], 'classic_meadow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stemHeight = clamp(options.stemHeight, 0.42, 0.86, 0.62);
    const petalCount = clampInt(options.petalCount, 8, 16, 12);
    const hasCompanionBudsAndDew = options.hasCompanionBudsAndDew !== undefined ? Boolean(options.hasCompanionBudsAndDew) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, stemHeight, petalCount, hasCompanionBudsAndDew, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        classic_meadow: { petal: '#FFF8EE', disc: '#F4B832', discRim: '#D68A1E', stem: '#439448', leaf: '#2E783D', moss: '#56A846', soil: '#5A402E', pebble: '#8A909A', glow: '#FFE169' },
        blush_pink: { petal: '#FFD6E0', disc: '#F7C244', discRim: '#D98E2B', stem: '#49994E', leaf: '#337E43', moss: '#5DAE4E', soil: '#5E4432', pebble: '#949098', glow: '#FF9EC4' },
        sunlit_gold: { petal: '#FFF1B8', disc: '#F29622', discRim: '#C76916', stem: '#4C9B42', leaf: '#357D35', moss: '#64B246', soil: '#63452E', pebble: '#948B80', glow: '#FFBE3B' },
        twilight_violet: { petal: '#E6D6FF', disc: '#F6BE4F', discRim: '#B57B28', stem: '#387D56', leaf: '#265E46', moss: '#408A58', soil: '#46383E', pebble: '#767E92', glow: '#7EE8FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_meadow;
    const glowHex = resolveHex(accentColor, pal.glow);

    const moundHVal = 0.095 * S;
    const stemHVal = stemHeight * S;
    const L = strictLayout({
        S,
        rMound: 0.24 * S,
        moundH: moundHVal,
        rSoil: 0.115 * S,
        soilH: 0.022 * S,
        stemH: stemHVal,
        rStemBase: 0.022 * S,
        rStemTip: 0.015 * S,
        heroHeadX: 0.032 * S,
        heroHeadY: moundHVal + stemHVal,
        heroHeadZ: 0.048 * S,
        rDisc: 0.088 * S,
        discH: 0.052 * S,
        petalLen: 0.175 * S,
        petalW: 0.046 * S,
        petalThick: 0.013 * S,
        rSubDisc: 0.056 * S,
        subHeadX: -0.145 * S,
        subHeadY: moundHVal + stemHVal * 0.66,
        subHeadZ: 0.075 * S,
        budHeadX: 0.138 * S,
        budHeadY: moundHVal + stemHVal * 0.56,
        budHeadZ: -0.068 * S,
        rDew: 0.014 * S
    });

    const matSoil = makeMat('mat_daisy_soil', 'stone_mineral', { color: pal.soil, roughness: 0.92, metalness: 0.0, weathering: roleProfile.weatheringPreset });
    const matPebble = makeMat('mat_daisy_pebble', 'stone_mineral', { color: pal.pebble, roughness: 0.88, metalness: 0.02 });
    const matMoss = makeMat('mat_daisy_moss', 'primary_surface', { color: pal.moss, roughness: 0.82, metalness: 0.02 });
    const matStem = makeMat('mat_daisy_stem', 'wood_natural', { color: pal.stem, roughness: 0.66, metalness: 0.02 });
    const matLeaf = makeMat('mat_daisy_leaf', 'cloth_accent', { color: pal.leaf, roughness: 0.62, metalness: 0.02 });
    const matPetal = makeMat('mat_daisy_petal', 'primary_surface', { color: pal.petal, roughness: 0.44, metalness: 0.02, aoMode: 'warm', aoBottom: 0.86, aoTop: 1.0 });
    const matDisc = makeMat('mat_daisy_disc', 'secondary_trim', { color: pal.disc, roughness: 0.54, metalness: 0.04, aoMode: 'warm' });
    const matDiscRim = makeMat('mat_daisy_disc_rim', 'secondary_trim', { color: pal.discRim, roughness: 0.62, metalness: 0.04 });
    const matDew = makeMat('mat_daisy_dew_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.4 : 0.15,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.4,
        nightUseAccent: true
    });

    const pollenDecalMat = makeCanvasDecal('mat_daisy_pollen_decal', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rMax = w * 0.48;
        const grad = ctx2d.createRadialGradient(cx, cy, rMax * 0.08, cx, cy, rMax);
        grad.addColorStop(0, '#FFF1A8');
        grad.addColorStop(0.55, pal.disc);
        grad.addColorStop(1, pal.discRim);
        ctx2d.fillStyle = grad;
        ctx2d.fillRect(0, 0, w, h);
        const goldenAngle = Math.PI * (3 - Math.sqrt(5));
        for (let i = 0; i < 92; i++) {
            const frac = Math.sqrt((i + 0.5) / 92);
            const ang = i * goldenAngle;
            const px = cx + Math.cos(ang) * frac * rMax * 0.88;
            const py = cy + Math.sin(ang) * frac * rMax * 0.88;
            const dotR = (3.6 + (1 - frac) * 3.0) * (w / 256);
            ctx2d.beginPath();
            ctx2d.arc(px, py, dotR, 0, Math.PI * 2);
            ctx2d.fillStyle = frac < 0.35 ? '#FFE57A' : (frac < 0.72 ? '#D98E1E' : '#B56B14');
            ctx2d.fill();
            ctx2d.beginPath();
            ctx2d.arc(px - dotR * 0.25, py - dotR * 0.25, dotR * 0.35, 0, Math.PI * 2);
            ctx2d.fillStyle = 'rgba(255,250,220,0.65)';
            ctx2d.fill();
        }
    }, {
        width: 256, height: 256, clipCircle: true, roughness: 0.48, metalness: 0.04,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.06,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_meadow;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_daisy_petal) matByName.mat_daisy_petal.color.set(p.petal);
        if (matByName.mat_daisy_disc) matByName.mat_daisy_disc.color.set(p.disc);
        if (matByName.mat_daisy_disc_rim) matByName.mat_daisy_disc_rim.color.set(p.discRim);
        if (matByName.mat_daisy_stem) matByName.mat_daisy_stem.color.set(p.stem);
        if (matByName.mat_daisy_leaf) matByName.mat_daisy_leaf.color.set(p.leaf);
        if (matByName.mat_daisy_moss) matByName.mat_daisy_moss.color.set(p.moss);
        if (matByName.mat_daisy_soil) matByName.mat_daisy_soil.color.set(p.soil);
        if (matByName.mat_daisy_pebble) matByName.mat_daisy_pebble.color.set(p.pebble);
        if (matByName.mat_daisy_dew_glow) {
            matByName.mat_daisy_dew_glow.color.set(g);
            setDayEmissive(matByName.mat_daisy_dew_glow, g, 0.15);
            setNightEmissive(matByName.mat_daisy_dew_glow, g, 1.4);
        }
        if (matByName.mat_daisy_pollen_decal) {
            setDayEmissive(matByName.mat_daisy_pollen_decal, g, 0.06);
            setNightEmissive(matByName.mat_daisy_pollen_decal, g, 0.55);
        }
    });

    const moundPts = [
        [0, 0],
        [L.rMound * 0.92, 0],
        [L.rMound, L.moundH * 0.24],
        [L.rMound * 0.94, L.moundH * 0.58],
        [L.rMound * 0.72, L.moundH * 0.88],
        [L.rMound * 0.36, L.moundH],
        [0, L.moundH]
    ];
    const earthMound = markNamedPart(makeMesh('daisy_earth_mound', makeLatheProfile(moundPts, 18), matMoss));
    animGroup.add(earthMound);

    const soilPts = [
        [0, L.moundH - 0.014 * S],
        [L.rSoil, L.moundH - 0.014 * S],
        [L.rSoil * 1.04, L.moundH + L.soilH * 0.35],
        [L.rSoil * 0.78, L.moundH + L.soilH],
        [0, L.moundH + L.soilH]
    ];
    const soilCollar = markNamedPart(makeMesh('daisy_soil_collar', makeLatheProfile(soilPts, 14), matSoil));
    animGroup.add(soilCollar);

    const mossTuftGeo = makeSmoothBlob(0.056 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.25, scaleY: 0.68, scaleZ: 1.1 });
    for (const [ti, ang, dist] of [[1, 0.65, 0.135 * S], [2, 2.75, 0.14 * S], [3, -1.55, 0.13 * S]]) {
        const tuft = makeMesh(`daisy_moss_tuft_${ti}`, mossTuftGeo, matMoss);
        tuft.position.set(Math.cos(ang) * dist, L.moundH * 0.74, Math.sin(ang) * dist);
        tuft.rotation.y = ang + (rand() - 0.5) * 0.4;
        animGroup.add(tuft);
    }
    mossTuftGeo.dispose();

    const pebbleGeo = makeSmoothBlob(0.036 * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.32, scaleY: 0.62, scaleZ: 0.96 });
    for (const [pi, px, pz, ry, sc] of [[1, 0.125 * S, 0.115 * S, 0.5, 1.0], [2, -0.135 * S, -0.095 * S, 2.1, 0.78]]) {
        const peb = makeMesh(`daisy_pebble_${pi}`, pebbleGeo, matPebble);
        peb.position.set(px, L.moundH * 0.76, pz);
        peb.rotation.set(0.08, ry, -0.06);
        peb.scale.setScalar(sc);
        animGroup.add(peb);
    }
    pebbleGeo.dispose();

    const mainStemPts = [
        [0, L.moundH - 0.01 * S, 0],
        [-0.018 * S, L.moundH + L.stemH * 0.34, 0.012 * S],
        [0.016 * S, L.moundH + L.stemH * 0.70, 0.034 * S],
        [L.heroHeadX, L.heroHeadY - 0.012 * S, L.heroHeadZ]
    ];
    const mainStem = markNamedPart(makeMesh(
        'daisy_stem_main',
        makeTaperedTube(mainStemPts, [L.rStemBase, L.rStemBase * 0.82, L.rStemTip, L.rStemTip * 1.32], 12, 8),
        matStem
    ));
    animGroup.add(mainStem);

    const buildLeafGeo = (len, width, thick) => makeLoftSurface(
        [[0, 0, 0], [0, len * 0.16, len * 0.36], [0, len * 0.22, len * 0.72], [0, len * 0.11, len]],
        [
            { t: 0, profile: 'circle', scaleX: width * 0.28, scaleY: thick * 0.75 },
            { t: 0.34, profile: 'circle', scaleX: width * 0.78, scaleY: thick },
            { t: 0.68, profile: 'circle', scaleX: width, scaleY: thick * 0.85 },
            { t: 1.0, profile: 'circle', scaleX: width * 0.14, scaleY: thick * 0.35 }
        ],
        { tubularSeg: 6, radialSeg: 8, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true }
    );

    const basalLeafGeo = buildLeafGeo(0.21 * S, 0.056 * S, 0.012 * S);
    const basalAngles = [0.42, 2.52, -1.72];
    let dewLeafHost = null;
    for (const [li, ang] of basalAngles.entries()) {
        const leaf = markNamedPart(makeMesh(`daisy_leaf_base_${li + 1}`, basalLeafGeo, matLeaf));
        leaf.position.set(Math.sin(ang) * 0.025 * S, L.moundH + 0.008 * S, Math.cos(ang) * 0.025 * S);
        leaf.rotation.set(-0.18 + (rand() - 0.5) * 0.08, ang, (rand() - 0.5) * 0.12);
        animGroup.add(leaf);
        if (li === 0) dewLeafHost = leaf;
    }
    basalLeafGeo.dispose();

    const stemLeafGeo = buildLeafGeo(0.145 * S, 0.038 * S, 0.010 * S);
    for (const [si, sx, sy, sz, ry, rx] of [
        [1, -0.015 * S, L.moundH + L.stemH * 0.34, 0.012 * S, -1.22, -0.32],
        [2, 0.012 * S, L.moundH + L.stemH * 0.58, 0.026 * S, 1.38, -0.26]
    ]) {
        const sLeaf = makeMesh(`daisy_leaf_stem_${si}`, stemLeafGeo, matLeaf);
        sLeaf.position.set(sx, sy, sz);
        sLeaf.rotation.set(rx, ry, 0);
        animGroup.add(sLeaf);
    }
    stemLeafGeo.dispose();

    const heroHeadGroup = makeGroup('daisy_hero_head_group');
    heroHeadGroup.position.set(L.heroHeadX, L.heroHeadY, L.heroHeadZ);
    heroHeadGroup.rotation.set(0.38, -0.10, -0.08);
    animGroup.add(heroHeadGroup);

    const calyxPts = [
        [0, -0.044 * S],
        [L.rStemTip * 1.15, -0.044 * S],
        [L.rDisc * 0.62, -0.026 * S],
        [L.rDisc * 0.96, -0.004 * S],
        [L.rDisc * 0.82, 0.006 * S],
        [0, 0.006 * S]
    ];
    const calyxCup = markNamedPart(makeMesh('daisy_calyx_cup', makeLatheProfile(calyxPts, 14), matLeaf));
    heroHeadGroup.add(calyxCup);

    const sepalGeo = makeLoftSurface(
        [[0, -0.018 * S, L.rDisc * 0.56], [0, -0.012 * S, L.rDisc * 0.96], [0, -0.022 * S, L.rDisc * 1.32]],
        [
            { t: 0, profile: 'circle', scaleX: 0.018 * S, scaleY: 0.007 * S },
            { t: 0.5, profile: 'circle', scaleX: 0.016 * S, scaleY: 0.006 * S },
            { t: 1.0, profile: 'circle', scaleX: 0.004 * S, scaleY: 0.003 * S }
        ],
        { tubularSeg: 4, radialSeg: 6, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true }
    );
    for (let k = 0; k < 6; k++) {
        const sep = makeMesh(`daisy_sepal_${k + 1}`, sepalGeo, matLeaf);
        sep.rotation.y = (k / 6) * Math.PI * 2 + 0.25;
        heroHeadGroup.add(sep);
    }
    sepalGeo.dispose();

    const discRimPts = [
        [0, -0.004 * S],
        [L.rDisc * 1.06, -0.004 * S],
        [L.rDisc * 1.04, 0.012 * S],
        [L.rDisc * 0.88, 0.018 * S],
        [0, 0.018 * S]
    ];
    const discCollar = makeMesh('daisy_disc_collar', makeLatheProfile(discRimPts, 16), matDiscRim);
    heroHeadGroup.add(discCollar);

    const discPts = [
        [0, 0.004 * S],
        [L.rDisc * 0.96, 0.004 * S],
        [L.rDisc, L.discH * 0.36],
        [L.rDisc * 0.84, L.discH * 0.76],
        [L.rDisc * 0.46, L.discH * 0.96],
        [0, L.discH]
    ];
    const discCore = markNamedPart(makeMesh('daisy_disc_core', makeLatheProfile(discPts, 18), matDisc));
    heroHeadGroup.add(discCore);

    mountSurfaceDecal('daisy_pollen_decal', discCore, pollenDecalMat, [L.rDisc * 1.56, L.rDisc * 1.56], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: heroHeadGroup
    });

    const buildPetalGeo = (len, width, thick) => makeLoftSurface(
        [[0, 0, 0], [0, 0.010 * S, len * 0.34], [0, 0.006 * S, len * 0.72], [0, -0.014 * S, len]],
        [
            { t: 0, profile: 'circle', scaleX: width * 0.36, scaleY: thick * 0.75 },
            { t: 0.32, profile: 'circle', scaleX: width * 0.86, scaleY: thick },
            { t: 0.72, profile: 'circle', scaleX: width, scaleY: thick * 0.90 },
            { t: 1.0, profile: 'circle', scaleX: width * 0.24, scaleY: thick * 0.38 }
        ],
        { tubularSeg: 6, radialSeg: 8, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true }
    );

    const heroPetalGeo = buildPetalGeo(L.petalLen, L.petalW, L.petalThick);
    for (let i = 0; i < petalCount; i++) {
        const ang = (i / petalCount) * Math.PI * 2;
        const altLayer = i % 2 === 0 ? 1 : -1;
        const petal = makeMesh(`daisy_petal_${i + 1}`, heroPetalGeo, matPetal);
        const rAnchor = L.rDisc * 0.74;
        petal.position.set(Math.sin(ang) * rAnchor, 0.008 * S + altLayer * 0.005 * S, Math.cos(ang) * rAnchor);
        petal.rotation.order = 'YXZ';
        petal.rotation.set(altLayer * 0.065 + (rand() - 0.5) * 0.04, ang, (rand() - 0.5) * 0.05);
        heroHeadGroup.add(petal);
    }
    heroPetalGeo.dispose();

    if (hasCompanionBudsAndDew) {
        const subStemPts = [
            [-0.022 * S, L.moundH - 0.01 * S, 0.015 * S],
            [-0.082 * S, L.moundH + L.stemH * 0.32, 0.048 * S],
            [L.subHeadX, L.subHeadY - 0.010 * S, L.subHeadZ]
        ];
        const subStem = markNamedPart(makeMesh(
            'daisy_stem_companion',
            makeTaperedTube(subStemPts, [L.rStemBase * 0.72, L.rStemTip * 0.78, L.rStemTip * 0.92], 10, 7),
            matStem
        ));
        animGroup.add(subStem);

        const subHeadGroup = makeGroup('daisy_companion_head_group');
        subHeadGroup.position.set(L.subHeadX, L.subHeadY, L.subHeadZ);
        subHeadGroup.rotation.set(0.46, -0.45, 0.28);
        animGroup.add(subHeadGroup);

        const subCalyxPts = [
            [0, -0.028 * S],
            [L.rStemTip * 0.85, -0.028 * S],
            [L.rSubDisc * 0.92, -0.002 * S],
            [0, 0.004 * S]
        ];
        subHeadGroup.add(makeMesh('daisy_companion_calyx', makeLatheProfile(subCalyxPts, 12), matLeaf));

        const subDiscPts = [
            [0, 0.002 * S],
            [L.rSubDisc * 0.96, 0.002 * S],
            [L.rSubDisc, L.discH * 0.26],
            [L.rSubDisc * 0.68, L.discH * 0.62],
            [0, L.discH * 0.68]
        ];
        subHeadGroup.add(markNamedPart(makeMesh('daisy_companion_disc', makeLatheProfile(subDiscPts, 14), matDisc)));

        const subPetalGeo = buildPetalGeo(L.petalLen * 0.64, L.petalW * 0.74, L.petalThick * 0.84);
        for (let j = 0; j < 8; j++) {
            const ang = (j / 8) * Math.PI * 2 + 0.18;
            const sPetal = makeMesh(`daisy_companion_petal_${j + 1}`, subPetalGeo, matPetal);
            const rSubAnchor = L.rSubDisc * 0.72;
            sPetal.position.set(Math.sin(ang) * rSubAnchor, 0.005 * S + (j % 2 === 0 ? 0.003 : -0.003) * S, Math.cos(ang) * rSubAnchor);
            sPetal.rotation.order = 'YXZ';
            sPetal.rotation.set((j % 2 === 0 ? 0.07 : -0.05), ang, 0);
            subHeadGroup.add(sPetal);
        }
        subPetalGeo.dispose();

        const budStemPts = [
            [0.022 * S, L.moundH - 0.01 * S, -0.018 * S],
            [0.095 * S, L.moundH + L.stemH * 0.38, -0.048 * S],
            [L.budHeadX, L.budHeadY, L.budHeadZ]
        ];
        animGroup.add(markNamedPart(makeMesh(
            'daisy_stem_bud',
            makeTaperedTube(budStemPts, [L.rStemBase * 0.66, L.rStemTip * 0.70, L.rStemTip * 0.76], 10, 7),
            matStem
        )));

        const budGroup = makeGroup('daisy_bud_head_group');
        budGroup.position.set(L.budHeadX, L.budHeadY, L.budHeadZ);
        budGroup.rotation.set(-0.34, 0.55, -0.46);
        animGroup.add(budGroup);

        const budCalyxPts = [
            [0, -0.018 * S],
            [0.014 * S, -0.018 * S],
            [0.036 * S, 0.012 * S],
            [0.026 * S, 0.036 * S],
            [0, 0.036 * S]
        ];
        budGroup.add(makeMesh('daisy_bud_calyx', makeLatheProfile(budCalyxPts, 12), matLeaf));

        const budTipPts = [
            [0, 0.026 * S],
            [0.025 * S, 0.026 * S],
            [0.028 * S, 0.048 * S],
            [0.014 * S, 0.068 * S],
            [0, 0.074 * S]
        ];
        budGroup.add(markNamedPart(makeMesh('daisy_bud_tip', makeLatheProfile(budTipPts, 12), matPetal)));

        const dewGeo = makeSmoothBlob(L.rDew, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 1.08, scaleY: 0.78, scaleZ: 1.08 });
        const dew1 = makeMesh('daisy_dewdrop_1', dewGeo, matDew);
        dew1.position.set(0.038 * S, L.discH * 0.74, 0.022 * S);
        heroHeadGroup.add(dew1);

        const dew2 = makeMesh('daisy_dewdrop_2', dewGeo, matDew);
        dew2.position.set(-0.026 * S, L.discH * 0.80, -0.018 * S);
        dew2.scale.setScalar(0.82);
        heroHeadGroup.add(dew2);

        if (dewLeafHost) {
            const dew3 = makeMesh('daisy_dewdrop_3', dewGeo, matDew);
            dew3.position.set(0, 0.048 * S, 0.115 * S);
            dew3.scale.setScalar(0.92);
            dewLeafHost.add(dew3);
        }
        dewGeo.dispose();

        for (const [gi, gx, gz, ang, hFrac] of [
            [1, -0.068 * S, 0.062 * S, -0.65, 0.34],
            [2, 0.075 * S, 0.055 * S, 0.75, 0.30],
            [3, 0.052 * S, -0.078 * S, 2.35, 0.36],
            [4, -0.078 * S, -0.062 * S, -2.25, 0.28]
        ]) {
            const gH = L.stemH * hFrac;
            const bladePts = [
                [gx, L.moundH - 0.01 * S, gz],
                [gx + Math.sin(ang) * 0.024 * S, L.moundH + gH * 0.55, gz + Math.cos(ang) * 0.024 * S],
                [gx + Math.sin(ang) * 0.064 * S, L.moundH + gH, gz + Math.cos(ang) * 0.064 * S]
            ];
            animGroup.add(makeMesh(
                `daisy_grass_blade_${gi}`,
                makeTaperedTube(bladePts, [0.012 * S, 0.008 * S, 0.002 * S], 6, 4, { profile: 'ribbon', aspect: 0.28 }),
                matMoss
            ));
        }
    }

    addSocket('front_entry', animGroup, [0, L.moundH * 0.45, L.rMound + 0.04 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('bloom_perch', animGroup, [L.heroHeadX, L.heroHeadY + L.discH + 0.015 * S, L.heroHeadZ + 0.02 * S], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addAutoCollider(animGroup, { name: 'col_daisy_main', type: 'capsule', parentNode: animGroup, layer: 'foliage' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}