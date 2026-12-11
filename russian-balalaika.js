// Asset: russian_balalaika | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Triangular Russian Prima Balalaika with vaulted multi-stave back, Khokhloma rosette, 3 asymmetric tuners, folding stage stand, and folk tassel.
// Archetype: ergonomic_furniture (music_stage) | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'russian_balalaika',
    name: 'Triangular Russian Balalaika',
    pack: 'music_stage',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['musical_instrument', 'stage_prop', 'folk_acoustic'],
    sceneTags: ['balalaika', 'russian', 'folk', 'music', 'instrument', 'stage', 'wood', 'vinyl_chibi'],
    region: ['eastern_europe'],
    cameraPreset: { fov: 35, azimuthDeg: 36, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'khokhloma_spruce', options: ['khokhloma_spruce', 'karelian_birch', 'imperial_walnut'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyWidth: { type: 'number', group: 'proportion', default: 0.44, min: 0.38, max: 0.52, step: 0.02 },
        hasStageStand: { type: 'boolean', group: 'structure', default: true },
        hasFolkTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Khokhloma Stage Prima', values: { colorway: 'khokhloma_spruce', accentColor: '', bodyWidth: 0.44, hasStageStand: true, hasFolkTassel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Karelian Cradle', values: { colorway: 'karelian_birch', accentColor: '', bodyWidth: 0.38, hasStageStand: false, hasFolkTassel: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Imperial Alto', values: { colorway: 'imperial_walnut', accentColor: '', bodyWidth: 0.52, hasStageStand: true, hasFolkTassel: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Stage Recital', values: { colorway: 'khokhloma_spruce', accentColor: '#FF9E2C', bodyWidth: 0.46, hasStageStand: true, hasFolkTassel: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Karelian Folk Display', values: { colorway: 'karelian_birch', accentColor: '#D4A24C', bodyWidth: 0.42, hasStageStand: false, hasFolkTassel: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['folk_accordion_bayan', 'acoustic_stage_stool', 'brass_music_stand', 'wooden_domra_lute'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeGroup, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeLoftSurface,
        makeTaperedTube, makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['khokhloma_spruce', 'karelian_birch', 'imperial_walnut'], 'khokhloma_spruce');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyWidth = clamp(options.bodyWidth, 0.38, 0.52, 0.44);
    const hasStageStand = options.hasStageStand !== undefined ? Boolean(options.hasStageStand) : true;
    const hasFolkTassel = options.hasFolkTassel !== undefined ? Boolean(options.hasFolkTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyWidth, hasStageStand, hasFolkTassel, nightMode, scale: S });

    const PALETTES = {
        khokhloma_spruce: {
            spruce: '#E2B778', staveDark: '#5E361E', staveLight: '#9C6236',
            ebony: '#241F1D', guard: '#B82935', brass: '#D4A24C',
            ivory: '#F4ECDC', velvet: '#8E1F2A', standWood: '#4B2D1A', glow: '#FF9E2C'
        },
        karelian_birch: {
            spruce: '#EBD3A3', staveDark: '#7C4828', staveLight: '#C59058',
            ebony: '#2C221E', guard: '#2B5DA8', brass: '#C4CED8',
            ivory: '#F7F2E8', velvet: '#224782', standWood: '#5E3C26', glow: '#78D6FF'
        },
        imperial_walnut: {
            spruce: '#C98C4B', staveDark: '#3E2518', staveLight: '#7D4E2E',
            ebony: '#1D1A19', guard: '#2E6F4E', brass: '#E0B153',
            ivory: '#EFE4CC', velvet: '#21543A', standWood: '#342015', glow: '#FFD166'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.khokhloma_spruce;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        bodyW: bodyWidth * S,
        bodyH: bodyWidth * 0.94 * S,
        topThick: 0.024 * S,
        bowlDepth: 0.145 * S,
        neckLen: 0.42 * S,
        neckWBot: 0.044 * S,
        neckWTop: 0.032 * S,
        neckD: 0.028 * S,
        fretThick: 0.008 * S,
        headLen: 0.135 * S,
        headWBot: 0.044 * S,
        headWTop: 0.072 * S,
        headThick: 0.022 * S,
        rSoundhole: 0.028 * S,
        bridgeY: bodyWidth * 0.94 * 0.25 * S,
        soundholeY: bodyWidth * 0.94 * 0.56 * S,
        standH: 0.44 * S,
        standW: bodyWidth * 0.72 * S,
        standD: 0.34 * S,
        cradleLiftY: hasStageStand ? 0.135 * S : 0.042 * S,
        instTiltX: hasStageStand ? -0.15 : -0.05
    });

    const matSpruce = makeMat('mat_balalaika_spruce', 'wood_natural', { color: pal.spruce, roughness: 0.56, metalness: 0.02 });
    const matStaveDark = makeMat('mat_balalaika_stave_dark', 'wood_natural', { color: pal.staveDark, roughness: 0.68, metalness: 0.02 });
    const matStaveLight = makeMat('mat_balalaika_stave_light', 'wood_natural', { color: pal.staveLight, roughness: 0.64, metalness: 0.02 });
    const matEbony = makeMat('mat_balalaika_ebony', 'secondary_trim', { color: pal.ebony, roughness: 0.74, metalness: 0.03 });
    const matGuard = makeMat('mat_balalaika_guard', 'primary_surface', { color: pal.guard, roughness: 0.28, metalness: 0.06, hdrClearcoat: 0.55 });
    const matBrass = makeMat('mat_balalaika_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matIvory = makeMat('mat_balalaika_ivory', 'secondary_trim', { color: pal.ivory, roughness: 0.34, metalness: 0.04 });
    const matVelvet = makeMat('mat_balalaika_velvet', 'cloth_accent', { color: pal.velvet, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold' });
    const matStandWood = makeMat('mat_balalaika_stand_wood', 'wood_natural', { color: pal.standWood, roughness: 0.72, metalness: 0.02 });
    const matCavity = makeMat('mat_balalaika_cavity', 'secondary_trim', { color: '#140E0B', roughness: 0.92, metalness: 0.0 });
    const matGlow = makeMat('mat_balalaika_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.khokhloma_spruce;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_balalaika_spruce) matByName.mat_balalaika_spruce.color.set(p.spruce);
        if (matByName.mat_balalaika_stave_dark) matByName.mat_balalaika_stave_dark.color.set(p.staveDark);
        if (matByName.mat_balalaika_stave_light) matByName.mat_balalaika_stave_light.color.set(p.staveLight);
        if (matByName.mat_balalaika_ebony) matByName.mat_balalaika_ebony.color.set(p.ebony);
        if (matByName.mat_balalaika_guard) matByName.mat_balalaika_guard.color.set(p.guard);
        if (matByName.mat_balalaika_brass) matByName.mat_balalaika_brass.color.set(p.brass);
        if (matByName.mat_balalaika_ivory) matByName.mat_balalaika_ivory.color.set(p.ivory);
        if (matByName.mat_balalaika_velvet) matByName.mat_balalaika_velvet.color.set(p.velvet);
        if (matByName.mat_balalaika_stand_wood) matByName.mat_balalaika_stand_wood.color.set(p.standWood);
        if (matByName.mat_balalaika_glow) {
            matByName.mat_balalaika_glow.color.set(g);
            setDayEmissive(matByName.mat_balalaika_glow, g, 0.25);
            setNightEmissive(matByName.mat_balalaika_glow, g, 1.50);
        }
    });

    const instGroup = makeGroup('balalaika_instrument_group');
    instGroup.position.set(0, L.cradleLiftY, hasStageStand ? 0.03 * S : 0);
    instGroup.rotation.set(L.instTiltX, 0, 0);
    animGroup.add(instGroup);

    const halfW = L.bodyW * 0.5;
    const triPts = [
        [-halfW, 0],
        [halfW, 0],
        [0, L.bodyH]
    ];

    const soundboardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(triPts, L.topThick, 0.005 * S, {
        axis: 'z', cornerRadius: 0.026 * S, cornerSegments: 4, bevelSegments: 2
    }));
    const soundboard = markNamedPart(makeMesh('balalaika_soundboard', soundboardGeo, matSpruce));
    soundboard.position.set(0, 0, 0);
    instGroup.add(soundboard);
    const frontZ = L.topThick * 0.5;

    const rimPts = [
        [-(halfW + 0.006 * S), -0.004 * S],
        [halfW + 0.006 * S, -0.004 * S],
        [0, L.bodyH + 0.006 * S]
    ];
    const bindingGeo = makeBeveledExtrude(rimPts, 0.018 * S, 0.004 * S, {
        axis: 'z', cornerRadius: 0.028 * S, cornerSegments: 4, bevelSegments: 2
    });
    const bindingRim = markNamedPart(makeMesh('balalaika_binding_rim', bindingGeo, matStaveDark));
    bindingRim.position.set(0, 0, -L.topThick * 0.5 - 0.005 * S);
    instGroup.add(bindingRim);

    const triCentY = L.bodyH * 0.36;
    const bowlProfile = (sx, sy) => [
        [-halfW * sx, (0 - triCentY) * sy],
        [0, (-0.018 * S - triCentY) * sy],
        [halfW * sx, (0 - triCentY) * sy],
        [halfW * 0.52 * sx, (L.bodyH * 0.52 - triCentY) * sy],
        [0, (L.bodyH - triCentY) * sy],
        [-halfW * 0.52 * sx, (L.bodyH * 0.52 - triCentY) * sy]
    ];
    const bowlPath = [
        [0, triCentY, -L.topThick * 0.35],
        [0, triCentY, -L.bowlDepth * 0.42],
        [0, triCentY + 0.012 * S, -L.bowlDepth * 0.78],
        [0, triCentY + 0.022 * S, -L.bowlDepth]
    ];
    const bowlStations = [
        { t: 0.0, profile: bowlProfile(0.98, 0.98), scaleX: 1, scaleY: 1 },
        { t: 0.38, profile: bowlProfile(0.84, 0.86), scaleX: 1, scaleY: 1 },
        { t: 0.78, profile: bowlProfile(0.54, 0.62), scaleX: 1, scaleY: 1 },
        { t: 1.0, profile: bowlProfile(0.16, 0.24), scaleX: 1, scaleY: 1 }
    ];
    const bowlGeo = makeLoftSurface(bowlPath, bowlStations, {
        tubularSeg: 10, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
    });
    const backBowl = markNamedPart(makeMesh('balalaika_back_bowl', bowlGeo, matStaveDark));
    instGroup.add(backBowl);

    const staveFracs = [-0.66, -0.33, 0.0, 0.33, 0.66];
    for (let i = 0; i < staveFracs.length; i++) {
        const f = staveFracs[i];
        const archZ = -L.bowlDepth * (1.0 - Math.abs(f) * 0.42);
        const stavePts = [
            [0, L.bodyH - 0.018 * S, -L.topThick * 0.45],
            [halfW * f * 0.48, L.bodyH * 0.56, archZ * 0.92],
            [halfW * f * 0.80, L.bodyH * 0.24, archZ * 0.88],
            [halfW * f * 0.90, 0.008 * S, -L.topThick * 0.45]
        ];
        const staveGeo = makeTaperedTube(stavePts, [0.008 * S, 0.016 * S, 0.018 * S, 0.011 * S], 10, 6, {
            profile: 'd_trim', aspect: 0.65, normalHint: [0, 0, -1]
        });
        const staveMat = i % 2 === 0 ? matStaveLight : matStaveDark;
        const stave = makeMesh(`balalaika_back_stave_${i + 1}`, staveGeo, staveMat);
        instGroup.add(stave);
    }

    const cornerGeo = makeRoundedBox(0.036 * S, 0.028 * S, 0.038 * S, 0.008 * S, 2, roleProfile.smoothness);
    for (const sgn of [-1, 1]) {
        const corner = makeMesh(`balalaika_corner_guard_${sgn > 0 ? 'l' : 'r'}`, cornerGeo, matIvory);
        corner.position.set(sgn * (halfW - 0.012 * S), 0.010 * S, -0.004 * S);
        instGroup.add(corner);
    }
    cornerGeo.dispose();

    const cavityGeo = new THREE.CylinderGeometry(L.rSoundhole * 0.96, L.rSoundhole * 0.96, 0.012 * S, 16);
    const cavity = makeMesh('balalaika_soundhole_cavity', cavityGeo, matCavity, false);
    cavity.rotation.x = Math.PI * 0.5;
    cavity.position.set(0, L.soundholeY, frontZ - 0.002 * S);
    instGroup.add(cavity);

    const rosetteRingGeo = makeLatheProfile([
        [L.rSoundhole * 0.95, 0],
        [L.rSoundhole * 1.48, 0],
        [L.rSoundhole * 1.44, 0.005 * S],
        [L.rSoundhole * 0.98, 0.005 * S],
        [L.rSoundhole * 0.95, 0]
    ], 20);
    const rosetteRing = markNamedPart(makeMesh('balalaika_rosette_ring', rosetteRingGeo, matStaveDark));
    rosetteRing.rotation.x = Math.PI * 0.5;
    rosetteRing.position.set(0, L.soundholeY, frontZ + 0.001 * S);
    instGroup.add(rosetteRing);

    const matRosetteDecal = makeCanvasDecal('mat_balalaika_rosette_decal', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rOuter = w * 0.46;
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx2d.fillStyle = pal.staveDark;
        ctx2d.fill();
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.stroke();
        for (let k = 0; k < 12; k++) {
            const ang = (k / 12) * Math.PI * 2;
            const px = cx + Math.cos(ang) * (rOuter * 0.78);
            const py = cy + Math.sin(ang) * (rOuter * 0.78);
            ctx2d.beginPath();
            ctx2d.arc(px, py, 14, 0, Math.PI * 2);
            ctx2d.fillStyle = k % 2 === 0 ? pal.guard : pal.brass;
            ctx2d.fill();
        }
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rOuter * 0.56, 0, Math.PI * 2);
        ctx2d.fillStyle = '#140E0B';
        ctx2d.fill();
        ctx2d.strokeStyle = pal.ivory;
        ctx2d.lineWidth = 6;
        ctx2d.stroke();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.36, metalness: 0.12 });
    mountSurfaceDecal('balalaika_rosette_art', soundboard, matRosetteDecal, [L.rSoundhole * 2.9, L.rSoundhole * 2.9], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0065 * S,
        offsetUV: [0, L.soundholeY - L.bodyH * 0.5], parent: instGroup
    });

    const guardPts = [
        [-L.bodyW * 0.24, L.soundholeY - L.rSoundhole * 1.65],
        [L.bodyW * 0.24, L.soundholeY - L.rSoundhole * 1.65],
        [L.bodyW * 0.30, L.bridgeY + 0.045 * S],
        [-L.bodyW * 0.30, L.bridgeY + 0.045 * S]
    ];
    const guardGeo = makeBeveledExtrude(guardPts, 0.005 * S, 0.0018 * S, {
        axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2
    });
    const pickguard = markNamedPart(makeMesh('balalaika_pickguard', guardGeo, matGuard));
    pickguard.position.set(0, 0, frontZ + 0.004 * S);
    instGroup.add(pickguard);

    const bridgePts = [
        [-0.046 * S, 0],
        [0.046 * S, 0],
        [0.034 * S, 0.022 * S],
        [-0.034 * S, 0.022 * S]
    ];
    const bridgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bridgePts, 0.014 * S, 0.002 * S, {
        axis: 'y', cornerRadius: 0.004 * S, bevelSegments: 2
    }));
    const bridge = markNamedPart(makeMesh('balalaika_bridge', bridgeGeo, matEbony));
    bridge.rotation.x = Math.PI * 0.5;
    bridge.position.set(0, L.bridgeY, frontZ + 0.012 * S);
    instGroup.add(bridge);

    const saddle = makeMesh('balalaika_bridge_saddle', makeRoundedBox(0.068 * S, 0.005 * S, 0.006 * S, 0.0015 * S, 1, 2.5), matIvory);
    saddle.position.set(0, L.bridgeY, frontZ + 0.024 * S);
    instGroup.add(saddle);

    const heelGeo = makeRoundedBox(0.056 * S, 0.058 * S, 0.068 * S, 0.014 * S, 2, roleProfile.smoothness);
    const neckHeel = markNamedPart(makeMesh('balalaika_neck_heel', heelGeo, matStaveDark));
    neckHeel.position.set(0, L.bodyH - 0.012 * S, -0.028 * S);
    instGroup.add(neckHeel);

    const neckStartY = L.bodyH - 0.015 * S;
    const neckEndY = L.bodyH + L.neckLen;
    const neckGeo = makeLoftSurface(
        [[0, neckStartY, -0.008 * S], [0, L.bodyH + L.neckLen * 0.5, -0.006 * S], [0, neckEndY, -0.004 * S]],
        [
            { t: 0.0, profile: 'd_trim', scaleX: L.neckD * 0.95, scaleY: L.neckWBot * 0.54 },
            { t: 0.5, profile: 'd_trim', scaleX: L.neckD * 0.85, scaleY: (L.neckWBot + L.neckWTop) * 0.26 },
            { t: 1.0, profile: 'd_trim', scaleX: L.neckD * 0.78, scaleY: L.neckWTop * 0.52 }
        ],
        { tubularSeg: 10, radialSeg: 10, normalHint: [0, 0, -1], binormalHint: [1, 0, 0], smoothCapNormals: true }
    );
    const neck = markNamedPart(makeMesh('balalaika_neck', neckGeo, matStaveDark));
    instGroup.add(neck);

    const fretStartY = L.bodyH - 0.085 * S;
    const fretLen = neckEndY - fretStartY;
    const fretboardGeo = makeRoundedBox(L.neckWBot * 0.96, fretLen, L.fretThick, 0.003 * S, {
        segments: 2, smoothness: 2.5, taper: L.neckWTop / L.neckWBot, taperAnchor: 'bottom'
    });
    const fretboard = markNamedPart(makeMesh('balalaika_fretboard', fretboardGeo, matEbony));
    fretboard.position.set(0, fretStartY + fretLen * 0.5, frontZ + L.fretThick * 0.35);
    instGroup.add(fretboard);

    const fretCount = 12;
    const fretFrontZ = frontZ + L.fretThick * 0.85;
    for (let f = 1; f <= fretCount; f++) {
        const u = f / (fretCount + 1);
        const fy = neckEndY - u * fretLen * 0.92;
        const fw = (L.neckWTop + (L.neckWBot - L.neckWTop) * u) * 0.92;
        const fretBar = makeMesh(`balalaika_fret_${f}`, makeRoundedBox(fw, 0.0028 * S, 0.0032 * S, 0.0008 * S, 1, 2.4), matBrass);
        fretBar.position.set(0, fy, fretFrontZ + 0.0012 * S);
        instGroup.add(fretBar);
    }

    const inlayFracs = [0.22, 0.42, 0.62, 0.80];
    const inlayGeo = new THREE.CylinderGeometry(0.0038 * S, 0.0038 * S, 0.002 * S, 8);
    for (let k = 0; k < inlayFracs.length; k++) {
        const dot = makeMesh(`balalaika_fret_inlay_${k + 1}`, inlayGeo, matIvory, false);
        dot.rotation.x = Math.PI * 0.5;
        dot.position.set(0, neckEndY - inlayFracs[k] * fretLen * 0.90, fretFrontZ + 0.001 * S);
        instGroup.add(dot);
    }
    inlayGeo.dispose();

    const nut = markNamedPart(makeMesh('balalaika_nut', makeRoundedBox(L.neckWTop * 1.02, 0.007 * S, 0.009 * S, 0.002 * S, 1, 2.5), matIvory));
    nut.position.set(0, neckEndY, fretFrontZ + 0.0035 * S);
    instGroup.add(nut);

    const headGroup = makeGroup('balalaika_headstock_group');
    headGroup.position.set(0, neckEndY, 0);
    headGroup.rotation.set(-0.20, 0, 0);
    instGroup.add(headGroup);

    const headPts = [
        [-L.headWBot * 0.5, -0.004 * S],
        [L.headWBot * 0.5, -0.004 * S],
        [L.headWTop * 0.5, L.headLen * 0.86],
        [0, L.headLen],
        [-L.headWTop * 0.5, L.headLen * 0.86]
    ];
    const headGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(headPts, L.headThick, 0.004 * S, {
        axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2
    }));
    const headstock = markNamedPart(makeMesh('balalaika_headstock', headGeo, matStaveDark));
    headGroup.add(headstock);

    const headVeneer = makeMesh('balalaika_head_veneer', makeBeveledExtrude([
        [-L.headWBot * 0.38, 0.008 * S],
        [L.headWBot * 0.38, 0.008 * S],
        [L.headWTop * 0.38, L.headLen * 0.80],
        [0, L.headLen * 0.90],
        [-L.headWTop * 0.38, L.headLen * 0.80]
    ], 0.004 * S, 0.0012 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }), matEbony);
    headVeneer.position.set(0, 0, L.headThick * 0.5 + 0.0025 * S);
    headGroup.add(headVeneer);

    const pegSpecs = [
        { id: 'l1', side: 1, y: L.headLen * 0.34, postX: 0.012 * S },
        { id: 'l2', side: 1, y: L.headLen * 0.68, postX: 0.014 * S },
        { id: 'r1', side: -1, y: L.headLen * 0.50, postX: -0.013 * S }
    ];
    const rPeg = 0.0052 * S;
    const pegPostGeo = new THREE.CylinderGeometry(rPeg, rPeg, 0.022 * S, 8);
    const pegBtnGeo = makeRoundedBox(0.014 * S, 0.022 * S, 0.009 * S, 0.004 * S, 2, 2.5);
    const pegShaftGeo = new THREE.CylinderGeometry(0.0032 * S, 0.0032 * S, 0.028 * S, 8);
    const pegAnchorsInInst = [];

    for (const spec of pegSpecs) {
        const edgeX = spec.side * (L.headWBot * 0.5 + (L.headWTop - L.headWBot) * 0.5 * (spec.y / L.headLen));
        const post = makeMesh(`balalaika_tuner_post_${spec.id}`, pegPostGeo, matBrass);
        post.rotation.x = Math.PI * 0.5;
        post.position.set(spec.postX, spec.y, L.headThick * 0.5 + 0.008 * S);
        const shaft = makeMesh(`balalaika_tuner_shaft_${spec.id}`, pegShaftGeo, matBrass);
        shaft.rotation.z = Math.PI * 0.5;
        shaft.position.set(edgeX + spec.side * 0.010 * S, spec.y, -0.002 * S);
        const btn = markNamedPart(makeMesh(`balalaika_tuner_btn_${spec.id}`, pegBtnGeo, matIvory));
        btn.position.set(edgeX + spec.side * 0.026 * S, spec.y, -0.002 * S);
        const gearPlate = makeMesh(`balalaika_tuner_plate_${spec.id}`, makeRoundedBox(0.018 * S, 0.020 * S, 0.006 * S, 0.002 * S, 1, 2.5), matBrass);
        gearPlate.position.set(spec.postX, spec.y, -L.headThick * 0.5 - 0.003 * S);
        headGroup.add(post, shaft, btn, gearPlate);

        const localY = spec.y;
        const localZ = L.headThick * 0.5 + 0.014 * S;
        const cosH = Math.cos(-0.20), sinH = Math.sin(-0.20);
        pegAnchorsInInst.push([
            spec.postX,
            neckEndY + localY * cosH - localZ * sinH,
            localY * sinH + localZ * cosH
        ]);
    }
    pegPostGeo.dispose(); pegBtnGeo.dispose(); pegShaftGeo.dispose();

    const tunerBody = markNamedPart(makeMesh('balalaika_clip_tuner', makeRoundedBox(0.036 * S, 0.026 * S, 0.014 * S, 0.004 * S, 2, 2.5), matEbony));
    tunerBody.position.set(-L.headWTop * 0.44, L.headLen * 0.86, L.headThick * 0.5 + 0.006 * S);
    const tunerLed = makeMesh('balalaika_tuner_led', makeRoundedBox(0.024 * S, 0.007 * S, 0.003 * S, 0.001 * S, 1, 2.4), matGlow, false);
    tunerLed.position.set(-L.headWTop * 0.44, L.headLen * 0.86, L.headThick * 0.5 + 0.013 * S);
    headGroup.add(tunerBody, tunerLed);

    const stringXs = [-0.012 * S, 0, 0.012 * S];
    const nutXs = [-0.009 * S, 0, 0.009 * S];
    const pegOrder = [pegAnchorsInInst[2], pegAnchorsInInst[1], pegAnchorsInInst[0]];
    const rPin = 0.005 * S;
    const pinGeo = new THREE.CylinderGeometry(rPin, rPin * 1.15, 0.014 * S, 8);
    const rString = 0.0018 * S;

    for (let sIdx = 0; sIdx < 3; sIdx++) {
        const sx = stringXs[sIdx];
        const pin = makeMesh(`balalaika_tail_pin_${sIdx + 1}`, pinGeo, matBrass);
        pin.position.set(sx * 1.4, -0.004 * S, frontZ * 0.25);
        instGroup.add(pin);

        const pTail = [sx * 1.4, 0.002 * S, frontZ + 0.004 * S];
        const pBridge = [sx, L.bridgeY, frontZ + 0.026 * S];
        const pNut = [nutXs[sIdx], neckEndY, fretFrontZ + 0.007 * S];
        const pPeg = pegOrder[sIdx];

        makeStrutBetween(`balalaika_string_low_${sIdx + 1}`, pTail, pBridge, rString, matBrass, { parent: instGroup, embed: 0.002 * S, radialSeg: 6, shadow: false });
        makeStrutBetween(`balalaika_string_main_${sIdx + 1}`, pBridge, pNut, rString, matBrass, { parent: instGroup, embed: 0.002 * S, radialSeg: 6, shadow: false });
        makeStrutBetween(`balalaika_string_head_${sIdx + 1}`, pNut, pPeg, rString, matBrass, { parent: instGroup, embed: 0.002 * S, radialSeg: 6, shadow: false });
    }
    pinGeo.dispose();

    if (hasFolkTassel) {
        const finial = makeMesh('balalaika_head_finial', new THREE.SphereGeometry(0.008 * S, 8, 6), matBrass);
        finial.position.set(0, L.headLen + 0.005 * S, 0);
        headGroup.add(finial);

        const cordPts = [
            [0, L.headLen + 0.002 * S, 0],
            [0.024 * S, L.headLen - 0.028 * S, -0.008 * S],
            [0.034 * S, L.headLen - 0.088 * S, -0.014 * S]
        ];
        const tasselCord = makeMesh('balalaika_tassel_cord', makeTaperedTube(cordPts, 0.0032 * S, 8, 6), matBrass);
        const tasselCapGeo = makeLatheProfile([[0, 0], [0.009 * S, 0.002 * S], [0.007 * S, 0.016 * S], [0, 0.018 * S]], 10);
        const tasselCap = makeMesh('balalaika_tassel_cap', tasselCapGeo, matBrass);
        tasselCap.position.set(0.034 * S, L.headLen - 0.104 * S, -0.014 * S);
        const tasselSkirtGeo = makeLatheProfile([[0, 0], [0.016 * S, 0.006 * S], [0.012 * S, 0.048 * S], [0.007 * S, 0.064 * S], [0, 0.066 * S]], 12);
        const tasselSkirt = markNamedPart(makeMesh('balalaika_folk_tassel', tasselSkirtGeo, matVelvet));
        tasselSkirt.position.set(0.034 * S, L.headLen - 0.168 * S, -0.014 * S);
        headGroup.add(tasselCord, tasselCap, tasselSkirt);
        tasselCapGeo.dispose(); tasselSkirtGeo.dispose();
    }

    if (hasStageStand) {
        const standGroup = makeGroup('balalaika_stage_stand');
        animGroup.add(standGroup);

        const halfSW = L.standW * 0.5;
        const footGeo = makeRoundedBox(0.036 * S, 0.016 * S, 0.042 * S, 0.006 * S, 1, 2.5);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(`stand_front_leg_${tag}`, [sgn * halfSW, 0.010 * S, 0.11 * S], [sgn * (halfSW * 0.58), L.standH, -0.05 * S], [0.014 * S, 0.012 * S], matStandWood, { parent: standGroup, embed: 0.010 * S, radialSeg: 8 });
            makeStrutBetween(`stand_rear_leg_${tag}`, [sgn * (halfSW * 0.88), 0.010 * S, -L.standD * 0.68], [sgn * (halfSW * 0.58), L.standH, -0.05 * S], [0.013 * S, 0.011 * S], matStandWood, { parent: standGroup, embed: 0.010 * S, radialSeg: 8 });

            const hingePin = makeMesh(`stand_hinge_${tag}`, new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.034 * S, 10), matBrass);
            hingePin.rotation.z = Math.PI * 0.5;
            hingePin.position.set(sgn * (halfSW * 0.58), L.standH, -0.05 * S);
            standGroup.add(hingePin);

            const arm = markNamedPart(makeMesh(`stand_cradle_arm_${tag}`, makeRoundedBox(0.028 * S, 0.026 * S, 0.13 * S, 0.008 * S, 2, 2.5), matVelvet));
            arm.position.set(sgn * (halfSW * 0.78), L.cradleLiftY - 0.014 * S, 0.05 * S);
            const armTip = makeMesh(`stand_cradle_lip_${tag}`, makeRoundedBox(0.026 * S, 0.042 * S, 0.022 * S, 0.007 * S, 2, 2.5), matVelvet);
            armTip.position.set(sgn * (halfSW * 0.78), L.cradleLiftY + 0.006 * S, 0.108 * S);
            standGroup.add(arm, armTip);

            const footF = makeMesh(`stand_foot_f_${tag}`, footGeo, matEbony);
            footF.position.set(sgn * halfSW, 0.008 * S, 0.11 * S);
            const footB = makeMesh(`stand_foot_b_${tag}`, footGeo, matEbony);
            footB.position.set(sgn * (halfSW * 0.88), 0.008 * S, -L.standD * 0.68);
            standGroup.add(footF, footB);
        }
        footGeo.dispose();

        makeStrutBetween('stand_top_crossbar', [-halfSW * 0.58, L.standH, -0.05 * S], [halfSW * 0.58, L.standH, -0.05 * S], 0.012 * S, matStandWood, { parent: standGroup, embed: 0.012 * S, radialSeg: 8 });
        makeStrutBetween('stand_mid_crossbar', [-halfSW * 0.84, L.cradleLiftY - 0.014 * S, 0.04 * S], [halfSW * 0.84, L.cradleLiftY - 0.014 * S, 0.04 * S], 0.012 * S, matBrass, { parent: standGroup, embed: 0.012 * S, radialSeg: 8 });
        makeStrutBetween('stand_rear_crossbar', [-halfSW * 0.78, 0.14 * S, -L.standD * 0.48], [halfSW * 0.78, 0.14 * S, -L.standD * 0.48], 0.011 * S, matStandWood, { parent: standGroup, embed: 0.012 * S, radialSeg: 8 });

        const backrestPad = makeMesh('stand_backrest_pad', makeRoundedBox(L.standW * 0.46, 0.048 * S, 0.032 * S, 0.010 * S, 2, 2.5), matVelvet);
        backrestPad.position.set(0, L.standH - 0.02 * S, -0.036 * S);
        standGroup.add(backrestPad);

        const plaqueHousing = markNamedPart(makeMesh('stand_plaque_frame', makeRoundedBox(0.15 * S, 0.046 * S, 0.018 * S, 0.005 * S, 2, 2.5), matBrass));
        plaqueHousing.position.set(0, L.cradleLiftY - 0.014 * S, 0.055 * S);
        standGroup.add(plaqueHousing);

        const matPlaque = makeCanvasDecal('mat_balalaika_plaque', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#1B1410';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = pal.brass;
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(8, 8, w - 16, h - 16);
            ctx2d.fillStyle = pal.ivory;
            ctx2d.font = 'bold 34px serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('BALALAIKA', w * 0.5, h * 0.5, w * 0.84);
        }, { width: 256, height: 80, roughness: 0.34, metalness: 0.20 });
        mountSurfaceDecal('stand_plaque_face', plaqueHousing, matPlaque, [0.13 * S, 0.034 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: standGroup
        });
    } else {
        const cradleBase = markNamedPart(makeMesh('balalaika_cradle_base', makeRoundedBox(L.bodyW * 0.76, 0.046 * S, 0.16 * S, 0.014 * S, 2, roleProfile.smoothness), matStandWood));
        cradleBase.position.set(0, 0.023 * S, -0.015 * S);
        const cradlePad = makeMesh('balalaika_cradle_pad', makeRoundedBox(L.bodyW * 0.66, 0.016 * S, 0.072 * S, 0.006 * S, 2, 2.5), matVelvet);
        cradlePad.position.set(0, 0.044 * S, -0.005 * S);
        const cradleTrim = makeMesh('balalaika_cradle_trim', makeRoundedBox(L.bodyW * 0.78, 0.010 * S, 0.166 * S, 0.004 * S, 1, 2.5), matBrass);
        cradleTrim.position.set(0, 0.008 * S, -0.015 * S);
        const cradleBackStop = makeMesh('balalaika_cradle_backstop', makeRoundedBox(0.08 * S, 0.095 * S, 0.026 * S, 0.008 * S, 2, 2.5), matStandWood);
        cradleBackStop.position.set(0, 0.068 * S, -0.076 * S);
        animGroup.add(cradleBase, cradlePad, cradleTrim, cradleBackStop);
    }

    const totalTopY = L.cradleLiftY + L.bodyH + L.neckLen + L.headLen + 0.08 * S;
    addSocket('grip', instGroup, [0, L.bodyH + L.neckLen * 0.45, -0.008 * S], [0, 0, 0], { provides: 'prop_small' });
    addSocket('label_anchor', animGroup, [0, totalTopY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_balalaika_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}