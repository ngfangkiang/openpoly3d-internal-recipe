// Asset: giant_glazed_ring | Pack: candy_fairytale | OpenPoly3D V1.0 Recipe
// Upright Candy Fairytale giant glazed ring arch monument on a stepped biscuit & frosting diorama plinth.
// Includes glossy icing drips, 360-degree confetti sprinkles, waffle buttresses, and optional drizzle + sugar lantern.

export const meta = {
    id: 'giant_glazed_ring',
    name: 'Giant Glazed Ring',
    pack: 'candy_fairytale',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['landmark_arch', 'night_glow', 'equippable_sockets'],
    sceneTags: ['candy', 'donut', 'glazed_ring', 'fairytale', 'bakery', 'monument', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'strawberry_pink', options: ['strawberry_pink', 'chocolate_fudge', 'matcha_cream'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        ringDiameter: { type: 'number', group: 'proportion', default: 3.2, min: 2.6, max: 3.8, step: 0.3 },
        hasDrizzleAndLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Strawberry Glazed Arch', values: { colorway: 'strawberry_pink', accentColor: '', ringDiameter: 3.2, hasDrizzleAndLantern: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Mini Bakery Ring', values: { colorway: 'strawberry_pink', accentColor: '', ringDiameter: 2.6, hasDrizzleAndLantern: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Fudge Monument', values: { colorway: 'chocolate_fudge', accentColor: '', ringDiameter: 3.8, hasDrizzleAndLantern: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Sugar Lantern Night', values: { colorway: 'matcha_cream', accentColor: '#FF9E2C', ringDiameter: 3.2, hasDrizzleAndLantern: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Wide Classic Glaze', values: { colorway: 'chocolate_fudge', accentColor: '#FF5FA2', ringDiameter: 3.5, hasDrizzleAndLantern: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['giant_lollipop_tree', 'gingerbread_cottage', 'wafer_bridge_span', 'cupcake_gazebo'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, lodSeg, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLoftSurface, makeTaperedTube,
        makeLatheProfile, makeSmoothBlob, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['strawberry_pink', 'chocolate_fudge', 'matcha_cream'], 'strawberry_pink');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const ringDiameter = clamp(options.ringDiameter, 2.6, 3.8, 3.2);
    const hasDrizzleAndLantern = options.hasDrizzleAndLantern !== undefined ? Boolean(options.hasDrizzleAndLantern) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, ringDiameter, hasDrizzleAndLantern, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        strawberry_pink: {
            glaze: '#F46CA2', drizzle: '#FFF5E8', dough: '#D89652', biscuit: '#C88D4E',
            cream: '#FFF4E6', wafer: '#B8743B', sprA: '#5CE1E6', sprB: '#FFD166', sprC: '#FFF8F0',
            glow: '#FF9E2C', caneA: '#E84A5F', caneB: '#FFF6EC'
        },
        chocolate_fudge: {
            glaze: '#4E2A1E', drizzle: '#F5B841', dough: '#D59350', biscuit: '#BE8449',
            cream: '#FBEBD6', wafer: '#9E6230', sprA: '#FF6B8B', sprB: '#6EE7B7', sprC: '#FFE082',
            glow: '#FFBE42', caneA: '#C93B4B', caneB: '#FFF4E2'
        },
        matcha_cream: {
            glaze: '#68B662', drizzle: '#FFF6E5', dough: '#DC9E5A', biscuit: '#C59054',
            cream: '#FFF7EC', wafer: '#A86D38', sprA: '#FF7AA2', sprB: '#FFE066', sprC: '#FFFFFF',
            glow: '#FF9E2C', caneA: '#3B8C5A', caneB: '#FFF7EC'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.strawberry_pink;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rMajor = ringDiameter * 0.5 * S;
    const rTube = clamp(ringDiameter * 0.165, 0.44, 0.62, 0.53) * S;
    const plinthH = 0.26 * S;
    const creamH = 0.14 * S;
    const ringCenterY = plinthH + creamH - 0.11 * S + rMajor + rTube;

    const L = strictLayout({
        S,
        rMajor,
        rTube,
        rTubeZ: rTube * 1.08,
        rTubeRad: rTube * 0.96,
        rGlazeZ: rTube * 1.08 + 0.024 * S,
        rGlazeRad: rTube * 0.96 + 0.024 * S,
        plinthW: (ringDiameter + 1.55) * S,
        plinthH,
        plinthD: 2.65 * S,
        creamW: (ringDiameter + 1.18) * S,
        creamH,
        creamD: 2.26 * S,
        ringCenterY,
        hasDrizzleAndLantern: hasDrizzleAndLantern ? 1 : 0
    });

    const matBiscuit = makeMat('mat_ring_biscuit', 'stone_mineral', {
        color: pal.biscuit, roughness: 0.88, metalness: 0.02, aoMode: 'warm', weathering: roleProfile.weatheringPreset
    });
    const matDough = makeMat('mat_ring_dough', 'organic_skin', {
        color: pal.dough, roughness: 0.78, metalness: 0.02, aoMode: 'warm'
    });
    const matWafer = makeMat('mat_ring_wafer', 'wood_natural', {
        color: pal.wafer, roughness: 0.72, metalness: 0.02, microKind: 'woven_basket'
    });
    const matCream = makeMat('mat_ring_cream', 'secondary_trim', {
        color: pal.cream, roughness: 0.48, metalness: 0.02, aoMode: 'warm'
    });
    const matGlaze = makeMat('mat_ring_glaze', 'primary_surface', {
        color: pal.glaze, roughness: 0.14, metalness: 0.06,
        hdrClearcoat: 0.92, hdrClearcoatRoughness: 0.08, surfaceFinish: 'glossy', aoMode: 'warm'
    });
    const matDrizzle = makeMat('mat_ring_drizzle', 'secondary_trim', {
        color: pal.drizzle, roughness: 0.18, metalness: 0.04,
        hdrClearcoat: 0.78, hdrClearcoatRoughness: 0.12, surfaceFinish: 'glossy'
    });
    const matSprA = makeMat('mat_ring_sprinkle_a', 'cloth_accent', { color: pal.sprA, roughness: 0.24, metalness: 0.04 });
    const matSprB = makeMat('mat_ring_sprinkle_b', 'cloth_accent', { color: pal.sprB, roughness: 0.24, metalness: 0.04 });
    const matSprC = makeMat('mat_ring_sprinkle_c', 'cloth_accent', { color: pal.sprC, roughness: 0.26, metalness: 0.04 });
    const matCaneA = makeMat('mat_ring_cane_a', 'cloth_accent', { color: pal.caneA, roughness: 0.20, metalness: 0.05 });
    const matBrass = makeMat('mat_ring_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlow = makeMat('mat_ring_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.strawberry_pink;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ring_glaze) matByName.mat_ring_glaze.color.set(p.glaze);
        if (matByName.mat_ring_drizzle) matByName.mat_ring_drizzle.color.set(p.drizzle);
        if (matByName.mat_ring_dough) matByName.mat_ring_dough.color.set(p.dough);
        if (matByName.mat_ring_biscuit) matByName.mat_ring_biscuit.color.set(p.biscuit);
        if (matByName.mat_ring_cream) matByName.mat_ring_cream.color.set(p.cream);
        if (matByName.mat_ring_wafer) matByName.mat_ring_wafer.color.set(p.wafer);
        if (matByName.mat_ring_sprinkle_a) matByName.mat_ring_sprinkle_a.color.set(p.sprA);
        if (matByName.mat_ring_sprinkle_b) matByName.mat_ring_sprinkle_b.color.set(p.sprB);
        if (matByName.mat_ring_sprinkle_c) matByName.mat_ring_sprinkle_c.color.set(p.sprC);
        if (matByName.mat_ring_cane_a) matByName.mat_ring_cane_a.color.set(p.caneA);
        if (matByName.mat_ring_glow) {
            matByName.mat_ring_glow.color.set(g);
            setDayEmissive(matByName.mat_ring_glow, g, 0.18);
            setNightEmissive(matByName.mat_ring_glow, g, 1.45);
        }
    });

    const plinth = markNamedPart(makeMesh(
        'biscuit_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, 2.4),
        matBiscuit
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const creamTier = markNamedPart(makeMesh(
        'frosting_plinth_tier',
        makeRoundedBox(L.creamW, L.creamH, L.creamD, 0.06 * S, 2, 2.35),
        matCream
    ));
    creamTier.position.set(0, L.plinthH + L.creamH * 0.5 - 0.015 * S, 0);
    animGroup.add(creamTier);

    const ringPathPts = [];
    const ringSegCount = lodSeg(36, 20);
    for (let i = 0; i < ringSegCount; i++) {
        const theta = (i / ringSegCount) * Math.PI * 2;
        ringPathPts.push([Math.cos(theta) * L.rMajor, L.ringCenterY + Math.sin(theta) * L.rMajor, 0]);
    }
    const doughGeo = makeLoftSurface(ringPathPts, [
        { t: 0.0, profile: 'circle', scaleX: L.rTubeZ * 1.01, scaleY: L.rTubeRad * 1.00 },
        { t: 0.25, profile: 'circle', scaleX: L.rTubeZ * 1.03, scaleY: L.rTubeRad * 1.02 },
        { t: 0.5, profile: 'circle', scaleX: L.rTubeZ * 0.99, scaleY: L.rTubeRad * 0.99 },
        { t: 0.75, profile: 'circle', scaleX: L.rTubeZ * 1.02, scaleY: L.rTubeRad * 1.01 },
        { t: 1.0, profile: 'circle', scaleX: L.rTubeZ * 1.01, scaleY: L.rTubeRad * 1.00 }
    ], { tubularSeg: ringSegCount, radialSeg: lodSeg(18, 10), closed: true, normalHint: [0, 0, 1] });
    const donutDough = markNamedPart(makeMesh('donut_dough_ring', doughGeo, matDough));
    animGroup.add(donutDough);

    const glazeStart = -0.18 * Math.PI;
    const glazeEnd = 1.18 * Math.PI;
    const glazePts = [];
    const glazeSamples = lodSeg(28, 16);
    for (let i = 0; i <= glazeSamples; i++) {
        const u = i / glazeSamples;
        const theta = glazeStart + u * (glazeEnd - glazeStart);
        glazePts.push([Math.cos(theta) * L.rMajor, L.ringCenterY + Math.sin(theta) * L.rMajor, 0]);
    }
    const glazeGeo = makeLoftSurface(glazePts, [
        { t: 0.0, profile: 'circle', scaleX: L.rTubeZ * 0.94, scaleY: L.rTubeRad * 0.94 },
        { t: 0.08, profile: 'circle', scaleX: L.rGlazeZ * 1.01, scaleY: L.rGlazeRad * 1.01 },
        { t: 0.5, profile: 'circle', scaleX: L.rGlazeZ * 1.03, scaleY: L.rGlazeRad * 1.02 },
        { t: 0.92, profile: 'circle', scaleX: L.rGlazeZ * 1.01, scaleY: L.rGlazeRad * 1.01 },
        { t: 1.0, profile: 'circle', scaleX: L.rTubeZ * 0.94, scaleY: L.rTubeRad * 0.94 }
    ], { tubularSeg: glazeSamples, radialSeg: lodSeg(18, 10), closed: false, normalHint: [0, 0, 1], smoothCapNormals: true });
    const donutGlaze = markNamedPart(makeMesh('donut_glaze_cap', glazeGeo, matGlaze));
    animGroup.add(donutGlaze);

    const evalGlazePoint = (theta, phi, extraOffset = 0) => {
        const cx = Math.cos(theta) * L.rMajor;
        const cy = L.ringCenterY + Math.sin(theta) * L.rMajor;
        const rx = Math.cos(theta);
        const ry = Math.sin(theta);
        const rad = L.rGlazeRad + extraOffset;
        const rz = L.rGlazeZ + extraOffset;
        const px = cx + rx * Math.sin(phi) * rad;
        const py = cy + ry * Math.sin(phi) * rad;
        const pz = Math.cos(phi) * rz;
        const nx = rx * Math.sin(phi);
        const ny = ry * Math.sin(phi);
        const nz = Math.cos(phi);
        return { pos: [px, py, pz], normal: [nx, ny, nz] };
    };

    const dripAngles = [
        { theta: -0.14 * Math.PI, sideZ: 1, len: 0.34 },
        { theta: 0.04 * Math.PI, sideZ: 1, len: 0.28 },
        { theta: 0.26 * Math.PI, sideZ: 1, len: 0.26 },
        { theta: 0.74 * Math.PI, sideZ: 1, len: 0.30 },
        { theta: 1.12 * Math.PI, sideZ: 1, len: 0.36 },
        { theta: -0.12 * Math.PI, sideZ: -1, len: 0.32 },
        { theta: 0.16 * Math.PI, sideZ: -1, len: 0.25 },
        { theta: 0.50 * Math.PI, sideZ: -1, len: 0.24 },
        { theta: 0.84 * Math.PI, sideZ: -1, len: 0.28 },
        { theta: 1.14 * Math.PI, sideZ: -1, len: 0.34 }
    ];
    for (let di = 0; di < dripAngles.length; di++) {
        const d = dripAngles[di];
        const phiBase = d.sideZ > 0 ? 0.06 * Math.PI : 0.94 * Math.PI;
        const p0 = evalGlazePoint(d.theta, phiBase, -0.025 * S).pos;
        const dropLen = d.len * S;
        const dripPts = [
            p0,
            [p0[0], p0[1] - dropLen * 0.42, p0[2] + d.sideZ * 0.014 * S],
            [p0[0], p0[1] - dropLen * 0.82, p0[2] + d.sideZ * 0.018 * S],
            [p0[0], p0[1] - dropLen, p0[2] + d.sideZ * 0.006 * S]
        ];
        const rBase = 0.068 * S;
        const dripGeo = makeTaperedTube(dripPts, [rBase * 1.15, rBase * 0.68, rBase * 0.95, rBase * 0.35], lodSeg(10, 6), lodSeg(8, 6));
        const dripMesh = makeMesh(`glaze_drip_${di + 1}`, dripGeo, matGlaze);
        animGroup.add(dripMesh);
    }

    const sprMats = [matSprA, matSprB, matSprC];
    const sprGeo = makeRoundedBox(0.16 * S, 0.044 * S, 0.048 * S, 0.018 * S, 1, 2.4);
    const upAxis = new THREE.Vector3(0, 1, 0);
    const nVec = new THREE.Vector3();
    const sprSpecs = [
        [0.08, 0.06], [0.18, 0.22], [0.28, -0.10], [0.36, 0.42], [0.46, 0.14],
        [0.54, -0.16], [0.62, 0.38], [0.72, 0.08], [0.82, 0.26], [0.92, -0.06],
        [0.14, 0.92], [0.24, 0.78], [0.34, 1.12], [0.44, 0.88], [0.56, 1.18],
        [0.66, 0.74], [0.76, 0.96], [0.86, 1.10], [0.20, 0.50], [0.50, 0.52],
        [0.80, 0.48], [0.02, 0.30]
    ];
    for (let si = 0; si < sprSpecs.length; si++) {
        const [thFrac, phiFrac] = sprSpecs[si];
        const sample = evalGlazePoint(thFrac * Math.PI, phiFrac * Math.PI, -0.004 * S);
        const spr = makeMesh(`glaze_sprinkle_${si + 1}`, sprGeo, sprMats[si % 3]);
        spr.position.set(sample.pos[0], sample.pos[1], sample.pos[2]);
        nVec.set(sample.normal[0], sample.normal[1], sample.normal[2]).normalize();
        spr.quaternion.setFromUnitVectors(upAxis, nVec);
        spr.rotateY((rand() - 0.5) * Math.PI);
        animGroup.add(spr);
    }
    sprGeo.dispose();

    const cradleX = L.rMajor * 0.54;
    const cradleH = 0.64 * S;
    const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, cradleH, 1.06 * S, 0.07 * S, 2, 2.45, 0.84));
    for (const sgn of [-1, 1]) {
        const cradle = markNamedPart(makeMesh(`wafer_cradle_${sgn > 0 ? 'l' : 'r'}`, cradleGeo, matWafer));
        cradle.position.set(sgn * cradleX, L.plinthH + L.creamH - 0.04 * S + cradleH * 0.5, 0);
        cradle.rotation.z = -sgn * 0.22;
        animGroup.add(cradle);
    }
    cradleGeo.dispose();

    const swirlProfile = [
        [0, 0], [0.22 * S, 0], [0.24 * S, 0.07 * S], [0.16 * S, 0.14 * S],
        [0.18 * S, 0.21 * S], [0.09 * S, 0.29 * S], [0.03 * S, 0.36 * S], [0, 0.39 * S]
    ];
    const swirlGeo = makeLatheProfile(swirlProfile, lodSeg(14, 10));
    const swirlCoords = [
        [L.rMajor * 0.34, L.creamD * 0.34],
        [-L.rMajor * 0.34, L.creamD * 0.34],
        [L.rMajor * 0.36, -L.creamD * 0.34],
        [-L.rMajor * 0.36, -L.creamD * 0.34]
    ];
    for (let wi = 0; wi < swirlCoords.length; wi++) {
        const [sx, sz] = swirlCoords[wi];
        const sw = makeMesh(`cream_rosette_${wi + 1}`, swirlGeo, matCream);
        sw.position.set(sx, L.plinthH + L.creamH - 0.025 * S, sz);
        animGroup.add(sw);
    }
    swirlGeo.dispose();

    const stepGeo = makeRoundedBox(0.84 * S, 0.10 * S, 0.42 * S, 0.03 * S, 2, 2.45);
    const stepFront = markNamedPart(makeMesh('wafer_step_front', stepGeo, matWafer));
    stepFront.position.set(0, L.plinthH + L.creamH + 0.025 * S, L.creamD * 0.36);
    const stepBack = makeMesh('wafer_step_back', stepGeo, matWafer);
    stepBack.position.set(0, L.plinthH + L.creamH + 0.025 * S, -L.creamD * 0.36);
    animGroup.add(stepFront, stepBack);
    stepGeo.dispose();

    const gumProfile = [
        [0, 0], [0.17 * S, 0], [0.19 * S, 0.08 * S], [0.16 * S, 0.18 * S], [0.08 * S, 0.25 * S], [0, 0.27 * S]
    ];
    const gumGeo = makeLatheProfile(gumProfile, lodSeg(14, 10));
    const gumSpecs = [
        [-L.plinthW * 0.36, L.plinthD * 0.28, 1.15, matSprA],
        [-L.plinthW * 0.30, L.plinthD * 0.34, 0.84, matSprB],
        [L.plinthW * 0.34, -L.plinthD * 0.28, 1.05, matSprB],
        [L.plinthW * 0.28, -L.plinthD * 0.34, 0.78, matSprA]
    ];
    for (let gi = 0; gi < gumSpecs.length; gi++) {
        const [gx, gz, gs, gMat] = gumSpecs[gi];
        const gum = makeMesh(`sugar_gumdrop_${gi + 1}`, gumGeo, gMat);
        gum.position.set(gx, L.plinthH - 0.015 * S, gz);
        gum.scale.set(gs, gs, gs);
        animGroup.add(gum);
    }
    gumGeo.dispose();

    const plaqueBezel = markNamedPart(makeMesh(
        'bakery_crest_plaque',
        makeRoundedBox(0.52 * S, 0.22 * S, 0.08 * S, 0.03 * S, 2, 2.4),
        matBrass
    ));
    plaqueBezel.position.set(0, L.plinthH * 0.52, L.plinthD * 0.5 + 0.015 * S);
    animGroup.add(plaqueBezel);

    const badgeMat = makeCanvasDecal('mat_bakery_badge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#3B2314';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#E6B84C';
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = '#FFF4E2';
        ctx2d.font = 'bold 74px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('GLAZE ARCH', w * 0.5, h * 0.52, w - 64);
    }, { width: 512, height: 224, roughness: 0.34, metalness: 0.22, transparent: false });
    mountSurfaceDecal('bakery_crest_decal', plaqueBezel, badgeMat, [0.46 * S, 0.18 * S], {
        face: '+z', surfaceOffset: 0.005 * S, parent: animGroup
    });

    if (hasDrizzleAndLantern) {
        const drizzleSegs = lodSeg(32, 18);
        for (const [tag, phiCenter, phase] of [['front', 0.16 * Math.PI, 0], ['back', 0.84 * Math.PI, 1.4]]) {
            const dPts = [];
            for (let i = 0; i <= drizzleSegs; i++) {
                const u = i / drizzleSegs;
                const theta = (0.08 + u * 0.84) * Math.PI;
                const phi = phiCenter + Math.sin(u * Math.PI * 7 + phase) * 0.22 * Math.PI;
                dPts.push(evalGlazePoint(theta, phi, 0.008 * S).pos);
            }
            const dGeo = makeTaperedTube(dPts, 0.026 * S, drizzleSegs, lodSeg(6, 5));
            const dMesh = markNamedPart(makeMesh(`icing_drizzle_${tag}`, dGeo, matDrizzle));
            animGroup.add(dMesh);
        }

        const caneX = L.plinthW * 0.37;
        const caneZ = L.plinthD * 0.22;
        const caneBaseY = L.plinthH - 0.02 * S;
        const caneTopY = caneBaseY + 2.12 * S;
        const canePts = [
            [caneX, caneBaseY, caneZ],
            [caneX + 0.05 * S, caneBaseY + 0.95 * S, caneZ],
            [caneX + 0.08 * S, caneTopY - 0.22 * S, caneZ],
            [caneX - 0.06 * S, caneTopY + 0.12 * S, caneZ + 0.08 * S],
            [caneX - 0.28 * S, caneTopY + 0.10 * S, caneZ + 0.14 * S],
            [caneX - 0.36 * S, caneTopY - 0.12 * S, caneZ + 0.16 * S]
        ];
        const canePost = markNamedPart(makeMesh(
            'candy_cane_lantern_post',
            makeTaperedTube(canePts, [0.085 * S, 0.074 * S, 0.068 * S, 0.062 * S, 0.058 * S, 0.052 * S], lodSeg(18, 12), lodSeg(10, 8)),
            matCream
        ));
        animGroup.add(canePost);

        const stripeGeo = makeRoundedBox(0.162 * S, 0.11 * S, 0.162 * S, 0.04 * S, 1, 2.3);
        for (let ci = 0; ci < 4; ci++) {
            const st = makeMesh(`cane_stripe_${ci + 1}`, stripeGeo, matCaneA);
            st.position.set(caneX + (0.02 + ci * 0.015) * S, caneBaseY + (0.36 + ci * 0.40) * S, caneZ);
            st.rotation.z = -0.18;
            animGroup.add(st);
        }
        stripeGeo.dispose();

        const caneMound = makeMesh('cane_cream_base', makeSmoothBlob(0.22 * S, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: 1.2, scaleY: 0.72, scaleZ: 1.2 }), matCream);
        caneMound.position.set(caneX, L.plinthH + 0.08 * S, caneZ);
        animGroup.add(caneMound);

        const hookTip = [caneX - 0.36 * S, caneTopY - 0.10 * S, caneZ + 0.16 * S];
        const lanternTopY = hookTip[1] - 0.24 * S;
        makeStrutBetween('lantern_hang_chain', hookTip, [hookTip[0], lanternTopY, hookTip[2]], 0.014 * S, matBrass, { parent: animGroup, embed: 0.02 * S });

        const capGeo = makeLatheProfile([[0, 0], [0.16 * S, 0], [0.14 * S, 0.06 * S], [0.06 * S, 0.13 * S], [0, 0.15 * S]], lodSeg(12, 8));
        const lanCap = makeMesh('sugar_lantern_cap', capGeo, matBrass);
        lanCap.position.set(hookTip[0], lanternTopY - 0.12 * S, hookTip[2]);
        const lanCore = markNamedPart(makeMesh(
            'sugar_lantern_core',
            makeLatheProfile([[0, 0], [0.08 * S, 0.02 * S], [0.12 * S, 0.12 * S], [0.11 * S, 0.24 * S], [0.06 * S, 0.28 * S], [0, 0.29 * S]], lodSeg(12, 8)),
            matGlow,
            false
        ));
        lanCore.position.set(hookTip[0], lanternTopY - 0.39 * S, hookTip[2]);
        const lanBase = makeMesh('sugar_lantern_base', makeRoundedBox(0.18 * S, 0.06 * S, 0.18 * S, 0.02 * S, 1, 2.4), matBrass);
        lanBase.position.set(hookTip[0], lanternTopY - 0.40 * S, hookTip[2]);
        animGroup.add(lanCap, lanCore, lanBase);
        capGeo.dispose();

        const rPearl = 0.055 * S;
        const pearlGeo = makeSmoothBlob(rPearl, { wSeg: 8, hSeg: 6, amp: 0.04 });
        const pearlThetas = [0.18, 0.34, 0.50, 0.66, 0.82];
        for (let pi = 0; pi < pearlThetas.length; pi++) {
            const pSample = evalGlazePoint(pearlThetas[pi] * Math.PI, -0.44 * Math.PI, 0.012 * S);
            const pearl = makeMesh(`arch_fairy_pearl_${pi + 1}`, pearlGeo, matGlow, false);
            pearl.position.set(pSample.pos[0], pSample.pos[1], pSample.pos[2]);
            animGroup.add(pearl);
        }
        pearlGeo.dispose();
    }

    addSocket('front_entry', animGroup, [0, L.plinthH + L.creamH, L.plinthD * 0.5 + 0.18 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, L.ringCenterY + L.rMajor + L.rGlazeRad, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('arch_center', animGroup, [0, L.ringCenterY, 0], [0, 0, 0], { accepts: ['vfx_status', 'pickup'] });

    addAutoCollider(plinth, { name: 'col_biscuit_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(donutDough, { name: 'col_glazed_ring_arch', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}