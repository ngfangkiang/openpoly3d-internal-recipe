// Asset: electric_ukulele | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Solid-body single-cutaway electric ukulele with 4-string hardware, preamp LEDs, and folding A-frame stage stand.

export const meta = {
    id: 'electric_ukulele',
    name: 'Electric Ukulele',
    pack: 'music_stage',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['music_instrument', 'stage_equipment', 'display_prop'],
    sceneTags: ['ukulele', 'electric', 'music', 'stage', 'instrument', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sunburst_koa', options: ['sunburst_koa', 'surf_teal', 'neon_crimson'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyWidth: { type: 'number', group: 'proportion', default: 0.28, min: 0.24, max: 0.33, step: 0.03 },
        hasStageStand: { type: 'boolean', group: 'structure', default: true },
        hasPickguard: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Koa Sunburst Stage', values: { colorway: 'sunburst_koa', accentColor: '', bodyWidth: 0.28, hasStageStand: true, hasPickguard: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Surf Solo', values: { colorway: 'surf_teal', accentColor: '', bodyWidth: 0.24, hasStageStand: false, hasPickguard: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Tenor Crimson Rig', values: { colorway: 'neon_crimson', accentColor: '', bodyWidth: 0.33, hasStageStand: true, hasPickguard: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Live Night Stage', values: { colorway: 'neon_crimson', accentColor: '#00E5FF', bodyWidth: 0.29, hasStageStand: true, hasPickguard: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Surf Pearl Upright', values: { colorway: 'surf_teal', accentColor: '#FF9E2C', bodyWidth: 0.31, hasStageStand: false, hasPickguard: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['vintage_tube_amp', 'stage_microphone_stand', 'mini_synth_keyboard', 'acoustic_guitar_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeGroup, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeLoftSurface, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sunburst_koa', 'surf_teal', 'neon_crimson'], 'sunburst_koa');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyWidth = clamp(options.bodyWidth, 0.24, 0.33, 0.28);
    const hasStageStand = options.hasStageStand !== undefined ? Boolean(options.hasStageStand) : true;
    const hasPickguard = options.hasPickguard !== undefined ? Boolean(options.hasPickguard) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyWidth, hasStageStand, hasPickguard, nightMode, scale: S });

    const PALETTES = {
        sunburst_koa: { body: '#B5622D', neck: '#9C6B3F', fret: '#4A2E20', guard: '#F3EAD8', metal: '#D4A24C', dark: '#2A2E35', glow: '#FF9E2C' },
        surf_teal: { body: '#2FA6A0', neck: '#D6B486', fret: '#2B2E36', guard: '#F6F2E9', metal: '#C2CDD8', dark: '#252A32', glow: '#00E5FF' },
        neon_crimson: { body: '#C63748', neck: '#6E4726', fret: '#23262E', guard: '#2B303A', metal: '#D4A24C', dark: '#20242B', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.sunburst_koa;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        bodyW: bodyWidth * S,
        halfW: bodyWidth * 0.5 * S,
        bodyH: 0.34 * S,
        bodyD: 0.052 * S,
        neckLen: 0.275 * S,
        neckWBot: 0.050 * S,
        neckWTop: 0.039 * S,
        neckD: 0.022 * S,
        headLen: 0.135 * S,
        headW: 0.072 * S,
        headD: 0.018 * S,
        nutY: 0.615 * S,
        bridgeY: 0.095 * S,
        tiltRad: hasStageStand ? -0.15 : 0,
        ukeBaseY: hasStageStand ? 0.136 * S : 0.012 * S,
        ukeBaseZ: hasStageStand ? 0.044 * S : 0,
        standTopY: 0.388 * S,
        standTopZ: -0.034 * S,
        cradleY: 0.125 * S,
        rLeg: 0.011 * S,
        rFoot: 0.018 * S,
        rKnob: 0.014 * S,
        rPost: 0.0055 * S,
        rPole: 0.0032 * S,
        rDot: 0.0028 * S,
        totalTopY: (hasStageStand ? 0.136 : 0.012) * S + 0.76 * S
    });

    const matBody = makeMat('mat_uke_body', 'primary_surface', {
        color: pal.body, roughness: 0.26, metalness: 0.06,
        clearcoat: 0.72, clearcoatRoughness: 0.14, hdrClearcoat: 0.85
    });
    const matNeck = makeMat('mat_uke_neck', 'wood_natural', { color: pal.neck, roughness: 0.66, metalness: 0.02 });
    const matFretboard = makeMat('mat_uke_fretboard', 'wood_natural', { color: pal.fret, roughness: 0.74, metalness: 0.02 });
    const matGuard = makeMat('mat_uke_pickguard', 'secondary_trim', { color: pal.guard, roughness: 0.48, metalness: 0.04 });
    const matHardware = makeMat('mat_uke_hardware', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92 });
    const matDarkMetal = makeMat('mat_uke_dark_metal', 'metal_hardware', { color: pal.dark, roughness: 0.48, metalness: 0.44, hdrMetalness: 0.74 });
    const matRubber = makeMat('mat_uke_rubber', 'secondary_trim', { color: '#1F232A', roughness: 0.88, metalness: 0.02, microKind: 'rubber' });
    const matKnurled = makeMat('mat_uke_knurled', 'metal_hardware', { color: pal.metal, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88, microKind: 'knurled_grip' });
    const matString = makeMat('mat_uke_strings', 'metal_hardware', { color: '#DDE5EE', roughness: 0.20, metalness: 0.58, hdrMetalness: 0.94 });
    const matGlow = makeMat('mat_uke_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matHeadDecal = makeCanvasDecal('mat_uke_head_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.metal;
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.moveTo(28, h * 0.62);
        ctx2d.bezierCurveTo(w * 0.30, h * 0.25, w * 0.65, h * 0.85, w - 28, h * 0.48);
        ctx2d.stroke();
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('UK-E1', w * 0.5, h * 0.44, w - 48);
    }, { width: 256, height: 128, roughness: 0.28, metalness: 0.10 });

    const matTunerDecal = makeCanvasDecal('mat_uke_tuner_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0F141C';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        const bars = [0.22, 0.34, 0.46, 0.58, 0.70, 0.82];
        bars.forEach((bx, idx) => {
            ctx2d.fillStyle = idx === 2 || idx === 3 ? glowHex : '#38465A';
            ctx2d.fillRect(w * bx - 8, h * 0.24, 16, h * 0.22);
        });
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('G C E A', w * 0.5, h * 0.72, w - 32);
    }, {
        width: 256, height: 128, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sunburst_koa;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_uke_body) matByName.mat_uke_body.color.set(p.body);
        if (matByName.mat_uke_neck) matByName.mat_uke_neck.color.set(p.neck);
        if (matByName.mat_uke_fretboard) matByName.mat_uke_fretboard.color.set(p.fret);
        if (matByName.mat_uke_pickguard) matByName.mat_uke_pickguard.color.set(p.guard);
        if (matByName.mat_uke_hardware) matByName.mat_uke_hardware.color.set(p.metal);
        if (matByName.mat_uke_knurled) matByName.mat_uke_knurled.color.set(p.metal);
        if (matByName.mat_uke_dark_metal) matByName.mat_uke_dark_metal.color.set(p.dark);
        if (matByName.mat_uke_glow) {
            matByName.mat_uke_glow.color.set(g);
            setDayEmissive(matByName.mat_uke_glow, g, 0.25);
            setNightEmissive(matByName.mat_uke_glow, g, 1.55);
        }
        if (matByName.mat_uke_tuner_decal) {
            setDayEmissive(matByName.mat_uke_tuner_decal, g, 0.25);
            setNightEmissive(matByName.mat_uke_tuner_decal, g, 1.40);
        }
    });

    const ukeHost = makeOffsetGroup(animGroup, 'uke_pose_offset', {
        rot: [L.tiltRad, 0, 0],
        pos: [0, L.ukeBaseY, L.ukeBaseZ]
    });

    const bodyPts = [
        [0, 0],
        [0.36 * L.halfW, 0.01 * L.bodyH],
        [0.78 * L.halfW, 0.08 * L.bodyH],
        [1.00 * L.halfW, 0.24 * L.bodyH],
        [0.96 * L.halfW, 0.42 * L.bodyH],
        [0.66 * L.halfW, 0.56 * L.bodyH],
        [0.84 * L.halfW, 0.72 * L.bodyH],
        [0.78 * L.halfW, 0.88 * L.bodyH],
        [0.48 * L.halfW, 0.98 * L.bodyH],
        [0.18 * L.halfW, 0.94 * L.bodyH],
        [-0.18 * L.halfW, 0.91 * L.bodyH],
        [-0.24 * L.halfW, 0.84 * L.bodyH],
        [-0.44 * L.halfW, 0.76 * L.bodyH],
        [-0.64 * L.halfW, 0.83 * L.bodyH],
        [-0.76 * L.halfW, 0.72 * L.bodyH],
        [-0.64 * L.halfW, 0.56 * L.bodyH],
        [-0.96 * L.halfW, 0.42 * L.bodyH],
        [-1.00 * L.halfW, 0.24 * L.bodyH],
        [-0.78 * L.halfW, 0.08 * L.bodyH],
        [-0.36 * L.halfW, 0.01 * L.bodyH]
    ];
    const bodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bodyPts, L.bodyD, 0.008 * S, {
        axis: 'z', cornerRadius: 0.016 * S, cornerSegments: 4, bevelSegments: 3, smoothBevel: true
    }));
    const bodyMesh = markNamedPart(makeMesh('uke_solid_body', bodyGeo, matBody));
    ukeHost.add(bodyMesh);

    if (hasPickguard) {
        const guardPts = [
            [-0.16 * L.halfW, 0.42 * L.bodyH],
            [-0.58 * L.halfW, 0.48 * L.bodyH],
            [-0.84 * L.halfW, 0.34 * L.bodyH],
            [-0.80 * L.halfW, 0.16 * L.bodyH],
            [-0.46 * L.halfW, 0.08 * L.bodyH],
            [-0.22 * L.halfW, 0.22 * L.bodyH],
            [-0.18 * L.halfW, 0.72 * L.bodyH],
            [-0.44 * L.halfW, 0.66 * L.bodyH],
            [-0.54 * L.halfW, 0.74 * L.bodyH],
            [-0.24 * L.halfW, 0.80 * L.bodyH]
        ];
        const guardGeo = makeBeveledExtrude(guardPts, 0.005 * S, 0.0015 * S, {
            axis: 'z', cornerRadius: 0.008 * S, cornerSegments: 3, bevelSegments: 2
        });
        const guardMesh = markNamedPart(makeMesh('uke_pickguard', guardGeo, matGuard));
        guardMesh.position.set(0, 0, L.bodyD * 0.5 + 0.0025 * S);
        ukeHost.add(guardMesh);

        const screwGeo = new THREE.CylinderGeometry(0.0024 * S, 0.0024 * S, 0.004 * S, 6);
        screwGeo.rotateX(Math.PI * 0.5);
        for (const [idx, [sx, sy]] of [[-0.52, 0.44], [-0.74, 0.24], [-0.48, 0.12], [-0.26, 0.75]].entries()) {
            const screw = makeMesh(`uke_guard_screw_${idx + 1}`, screwGeo, matHardware);
            screw.position.set(sx * L.halfW, sy * L.bodyH, L.bodyD * 0.5 + 0.005 * S);
            ukeHost.add(screw);
        }
        screwGeo.dispose();
    }

    const neckPath = [
        [0, L.bodyH * 0.85, -0.004 * S],
        [0, L.bodyH + L.neckLen * 0.45, -0.002 * S],
        [0, L.nutY + 0.006 * S, -0.001 * S]
    ];
    const neckGeo = makeLoftSurface(neckPath, [
        { t: 0, profile: 'd_trim', scaleX: L.neckD * 1.15, scaleY: L.neckWBot * 0.52 },
        { t: 0.45, profile: 'd_trim', scaleX: L.neckD * 0.92, scaleY: (L.neckWBot + L.neckWTop) * 0.255 },
        { t: 1, profile: 'd_trim', scaleX: L.neckD * 0.84, scaleY: L.neckWTop * 0.50 }
    ], { tubularSeg: 10, radialSeg: 12, normalHint: [0, 0, -1], binormalHint: [1, 0, 0] });
    const neckMesh = markNamedPart(makeMesh('uke_neck', neckGeo, matNeck));
    ukeHost.add(neckMesh);

    const fbLen = L.nutY - L.bodyH * 0.78;
    const fbGeo = makeRoundedBox(L.neckWBot * 1.02, fbLen, 0.009 * S, 0.0022 * S, {
        segments: 2, smoothness: 2.5, taper: L.neckWTop / L.neckWBot, taperAnchor: 'bottom'
    });
    const fbMesh = markNamedPart(makeMesh('uke_fretboard', fbGeo, matFretboard));
    fbMesh.position.set(0, L.bodyH * 0.78 + fbLen * 0.5, L.bodyD * 0.5 * 0.28 + 0.003 * S);
    ukeHost.add(fbMesh);

    const fbFrontZ = fbMesh.position.z + 0.0045 * S;
    const nutMesh = makeMesh('uke_bone_nut', makeRoundedBox(L.neckWTop * 1.02, 0.006 * S, 0.007 * S, 0.0015 * S, 1, 2.5), matGuard);
    nutMesh.position.set(0, L.nutY - 0.002 * S, fbFrontZ + 0.002 * S);
    ukeHost.add(nutMesh);

    const scaleLen = L.nutY - L.bridgeY;
    const fretGeoUnit = makeRoundedBox(1, 0.0026 * S, 0.0032 * S, 0.0008 * S, 1, 2.4);
    const inlayGeo = new THREE.CylinderGeometry(L.rDot, L.rDot, 0.0022 * S, 8);
    inlayGeo.rotateX(Math.PI * 0.5);
    const sideDotGeo = new THREE.SphereGeometry(0.0024 * S, 6, 5);
    const inlayFrets = [3, 5, 7, 10, 12];
    for (let f = 1; f <= 12; f++) {
        const yFret = L.nutY - scaleLen * (1 - Math.pow(2, -f / 12));
        const tNeck = clamp((yFret - L.bodyH * 0.78) / fbLen, 0, 1, 0.5);
        const wHere = L.neckWBot + (L.neckWTop - L.neckWBot) * tNeck;
        const fret = makeMesh(`uke_fret_${f}`, fretGeoUnit, matHardware);
        fret.scale.set(wHere * 0.96, 1, 1);
        fret.position.set(0, yFret, fbFrontZ + 0.001 * S);
        ukeHost.add(fret);

        if (inlayFrets.includes(f)) {
            const yPrev = L.nutY - scaleLen * (1 - Math.pow(2, -(f - 1) / 12));
            const yMid = (yFret + yPrev) * 0.5;
            if (f === 12) {
                for (const sgn of [-1, 1]) {
                    const dot = makeMesh(`uke_inlay_12_${sgn > 0 ? 'l' : 'r'}`, inlayGeo, matGuard);
                    dot.position.set(sgn * wHere * 0.22, yMid, fbFrontZ + 0.0008 * S);
                    ukeHost.add(dot);
                }
            } else {
                const dot = makeMesh(`uke_inlay_${f}`, inlayGeo, matGuard);
                dot.position.set(0, yMid, fbFrontZ + 0.0008 * S);
                ukeHost.add(dot);
            }
            const sideDot = makeMesh(`uke_side_marker_${f}`, sideDotGeo, matGlow, false);
            sideDot.position.set(wHere * 0.51, yMid, fbFrontZ - 0.003 * S);
            ukeHost.add(sideDot);
        }
    }
    fretGeoUnit.dispose();
    inlayGeo.dispose();
    sideDotGeo.dispose();

    const headHost = makeOffsetGroup(ukeHost, 'uke_headstock_offset', {
        rot: [-0.14, 0, 0],
        pos: [0, L.nutY, fbMesh.position.z - 0.004 * S]
    });
    const headPts = [
        [-L.neckWTop * 0.48, 0],
        [L.neckWTop * 0.48, 0],
        [L.headW * 0.48, L.headLen * 0.22],
        [L.headW * 0.52, L.headLen * 0.82],
        [L.headW * 0.34, L.headLen * 1.00],
        [-L.headW * 0.34, L.headLen * 1.00],
        [-L.headW * 0.52, L.headLen * 0.82],
        [-L.headW * 0.48, L.headLen * 0.22]
    ];
    const headGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(headPts, L.headD, 0.0035 * S, {
        axis: 'z', cornerRadius: 0.009 * S, cornerSegments: 3, bevelSegments: 2
    }));
    const headMesh = markNamedPart(makeMesh('uke_headstock', headGeo, matBody));
    headHost.add(headMesh);
    mountSurfaceDecal('uke_headstock_logo', headMesh, matHeadDecal, [L.headW * 0.68, L.headLen * 0.28], {
        face: '+z', surfaceOffset: 0.0035 * S, offsetUV: [0, L.headLen * 0.26], parent: headHost
    });

    const postGeo = makeLatheProfile([[0, 0], [L.rPost * 1.35, 0], [L.rPost * 1.35, 0.004 * S], [L.rPost, 0.005 * S], [L.rPost, 0.020 * S], [0, 0.020 * S]], 10);
    postGeo.rotateX(Math.PI * 0.5);
    const gearBoxGeo = makeRoundedBox(0.016 * S, 0.018 * S, 0.014 * S, 0.003 * S, 1, 2.5);
    const pegBtnGeo = makeRoundedBox(0.022 * S, 0.015 * S, 0.008 * S, 0.004 * S, 2, 2.3);
    const tunerCoords = [
        { id: 'g', sgn: 1, y: L.headLen * 0.34 },
        { id: 'c', sgn: 1, y: L.headLen * 0.72 },
        { id: 'e', sgn: -1, y: L.headLen * 0.72 },
        { id: 'a', sgn: -1, y: L.headLen * 0.34 }
    ];
    const tunerPostTips = [];
    for (const tc of tunerCoords) {
        const px = tc.sgn * L.headW * 0.26;
        const post = markNamedPart(makeMesh(`uke_tuner_post_${tc.id}`, postGeo, matHardware));
        post.position.set(px, tc.y, L.headD * 0.5 - 0.001 * S);
        const gear = makeMesh(`uke_tuner_gear_${tc.id}`, gearBoxGeo, matHardware);
        gear.position.set(px, tc.y, -L.headD * 0.5 - 0.005 * S);
        const stem = makeStrutBetween(`uke_tuner_stem_${tc.id}`, [px, tc.y, -L.headD * 0.5 - 0.005 * S], [tc.sgn * (L.headW * 0.5 + 0.022 * S), tc.y, -L.headD * 0.5 - 0.005 * S], 0.0032 * S, matHardware, { parent: headHost, embed: 0.003 * S });
        const btn = makeMesh(`uke_tuner_btn_${tc.id}`, pegBtnGeo, matHardware);
        btn.position.set(tc.sgn * (L.headW * 0.5 + 0.024 * S), tc.y, -L.headD * 0.5 - 0.005 * S);
        headHost.add(post, gear, btn);
        void stem;
        const postTipLocal = new THREE.Vector3(px, tc.y, L.headD * 0.5 + 0.014 * S);
        postTipLocal.applyAxisAngle(new THREE.Vector3(1, 0, 0), -0.14);
        postTipLocal.add(new THREE.Vector3(0, L.nutY, fbMesh.position.z - 0.004 * S));
        tunerPostTips.push([postTipLocal.x, postTipLocal.y, postTipLocal.z]);
    }
    postGeo.dispose();
    gearBoxGeo.dispose();
    pegBtnGeo.dispose();

    const frontZ = L.bodyD * 0.5;
    const pickupW = 0.068 * S, pickupH = 0.026 * S;
    const poleGeo = new THREE.CylinderGeometry(L.rPole, L.rPole, 0.008 * S, 8);
    poleGeo.rotateX(Math.PI * 0.5);
    for (const [pTag, py] of [['neck', 0.245 * S], ['bridge', 0.165 * S]]) {
        const ring = markNamedPart(makeMesh(`uke_pickup_ring_${pTag}`, makeRoundedBox(pickupW + 0.012 * S, pickupH + 0.010 * S, 0.010 * S, 0.003 * S, 2, 2.5), matHardware));
        ring.position.set(0, py, frontZ + 0.002 * S);
        const bobbin = makeMesh(`uke_pickup_bobbin_${pTag}`, makeRoundedBox(pickupW, pickupH, 0.014 * S, 0.004 * S, 2, 2.4), matDarkMetal);
        bobbin.position.set(0, py, frontZ + 0.005 * S);
        ukeHost.add(ring, bobbin);
        for (let s = 0; s < 4; s++) {
            const sx = (-1.5 + s) * 0.011 * S;
            const pole = makeMesh(`uke_pickup_pole_${pTag}_${s + 1}`, poleGeo, matHardware);
            pole.position.set(sx, py, frontZ + 0.011 * S);
            ukeHost.add(pole);
        }
    }
    poleGeo.dispose();

    const bridgePlate = markNamedPart(makeMesh('uke_bridge_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.066 * S, 0.036 * S, 0.012 * S, 0.004 * S, 2, 2.5)), matHardware));
    bridgePlate.position.set(0, L.bridgeY, frontZ + 0.004 * S);
    ukeHost.add(bridgePlate);

    const saddleGeo = makeRoundedBox(0.009 * S, 0.014 * S, 0.010 * S, 0.002 * S, 1, 2.5);
    const stringRadii = [0.0014 * S, 0.0017 * S, 0.0013 * S, 0.0011 * S];
    for (let s = 0; s < 4; s++) {
        const bx = (1.5 - s) * 0.011 * S;
        const nx = (1.5 - s) * 0.0085 * S;
        const saddle = makeMesh(`uke_bridge_saddle_${s + 1}`, saddleGeo, matDarkMetal);
        saddle.position.set(bx, L.bridgeY + 0.002 * S, frontZ + 0.010 * S);
        ukeHost.add(saddle);

        const pBridge = [bx, L.bridgeY + 0.002 * S, frontZ + 0.014 * S];
        const pNut = [nx, L.nutY, fbFrontZ + 0.006 * S];
        makeStrutBetween(`uke_string_main_${s + 1}`, pBridge, pNut, stringRadii[s], matString, { parent: ukeHost, embed: 0.002 * S, radialSeg: 6, shadow: false });
        makeStrutBetween(`uke_string_head_${s + 1}`, pNut, tunerPostTips[s], stringRadii[s] * 0.92, matString, { parent: ukeHost, embed: 0.002 * S, radialSeg: 6, shadow: false });
    }
    saddleGeo.dispose();

    const knobGeo = makeLatheProfile([
        [0, 0], [L.rKnob * 1.06, 0], [L.rKnob * 1.06, 0.004 * S],
        [L.rKnob, 0.005 * S], [L.rKnob, 0.018 * S], [L.rKnob * 0.85, 0.021 * S], [0, 0.021 * S]
    ], 14);
    knobGeo.rotateX(Math.PI * 0.5);
    for (const [kTag, kx, ky] of [['vol', -L.halfW * 0.42, 0.088 * S], ['tone', -L.halfW * 0.62, 0.132 * S]]) {
        const knob = markNamedPart(makeMesh(`uke_knob_${kTag}`, knobGeo, matKnurled));
        knob.position.set(kx, ky, frontZ + 0.002 * S);
        const cap = makeMesh(`uke_knob_dot_${kTag}`, new THREE.SphereGeometry(0.0024 * S, 6, 5), matGuard);
        cap.position.set(kx, ky + L.rKnob * 0.52, frontZ + 0.023 * S);
        ukeHost.add(knob, cap);
    }
    knobGeo.dispose();

    const swBase = makeMesh('uke_toggle_collar', makeRoundedBox(0.016 * S, 0.016 * S, 0.008 * S, 0.004 * S, 1, 2.5), matHardware);
    swBase.position.set(L.halfW * 0.54, 0.255 * S, frontZ + 0.002 * S);
    const swTip = makeMesh('uke_toggle_tip', makeRoundedBox(0.009 * S, 0.018 * S, 0.009 * S, 0.004 * S, 2, 2.3), matGuard);
    swTip.position.set(L.halfW * 0.54, 0.259 * S, frontZ + 0.013 * S);
    swTip.rotation.x = -0.35;
    ukeHost.add(swBase, swTip);

    const preampHousing = markNamedPart(makeMesh('uke_preamp_bezel', makeRoundedBox(0.046 * S, 0.028 * S, 0.010 * S, 0.004 * S, 2, 2.5), matDarkMetal));
    preampHousing.position.set(L.halfW * 0.52, 0.115 * S, frontZ + 0.002 * S);
    ukeHost.add(preampHousing);
    mountSurfaceDecal('uke_preamp_tuner_screen', preampHousing, matTunerDecal, [0.036 * S, 0.018 * S], {
        face: '+z', surfaceOffset: 0.003 * S, parent: ukeHost
    });
    const ledGeo = new THREE.SphereGeometry(0.0042 * S, 8, 6);
    const preampLed = makeMesh('uke_preamp_led', ledGeo, matGlow, false);
    preampLed.position.set(L.halfW * 0.52, 0.136 * S, frontZ + 0.006 * S);
    ukeHost.add(preampLed);
    ledGeo.dispose();

    const jackPlate = makeMesh('uke_output_jack_plate', makeRoundedBox(0.010 * S, 0.030 * S, 0.022 * S, 0.003 * S, 1, 2.5), matHardware);
    jackPlate.position.set(-L.halfW * 0.90, 0.135 * S, 0);
    jackPlate.rotation.z = -0.42;
    const jackNut = makeMesh('uke_output_jack_nut', new THREE.CylinderGeometry(0.0065 * S, 0.0065 * S, 0.012 * S, 6), matHardware);
    jackNut.rotation.z = Math.PI * 0.5 - 0.42;
    jackNut.position.set(-L.halfW * 0.94, 0.131 * S, 0);
    ukeHost.add(jackPlate, jackNut);

    const strapGeo = makeLatheProfile([[0, 0], [0.007 * S, 0], [0.005 * S, 0.006 * S], [0.0085 * S, 0.011 * S], [0, 0.012 * S]], 10);
    const strapBot = makeMesh('uke_strap_button_bot', strapGeo, matHardware);
    strapBot.rotation.x = Math.PI;
    strapBot.position.set(0, 0.002 * S, 0);
    const strapTop = makeMesh('uke_strap_button_top', strapGeo, matHardware);
    strapTop.rotation.z = -0.45;
    strapTop.position.set(L.halfW * 0.48, L.bodyH * 0.96, 0);
    ukeHost.add(strapBot, strapTop);
    strapGeo.dispose();

    const backZ = -L.bodyD * 0.5;
    const neckPlate = markNamedPart(makeMesh('uke_back_neck_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.062 * S, 0.006 * S, 0.004 * S, 2, 2.5)), matHardware));
    neckPlate.position.set(0, L.bodyH * 0.85, backZ - 0.001 * S);
    const cavityPlate = makeMesh('uke_back_cavity_plate', makeRoundedBox(0.072 * S, 0.088 * S, 0.005 * S, 0.008 * S, 2, 2.5), matDarkMetal);
    cavityPlate.position.set(-L.halfW * 0.36, 0.115 * S, backZ - 0.001 * S);
    const batteryBox = makeMesh('uke_back_battery_box', makeRoundedBox(0.042 * S, 0.054 * S, 0.006 * S, 0.004 * S, 2, 2.5), matDarkMetal);
    batteryBox.position.set(L.halfW * 0.42, 0.125 * S, backZ - 0.001 * S);
    ukeHost.add(neckPlate, cavityPlate, batteryBox);

    if (hasStageStand) {
        const standGroup = makeGroup('stage_stand_group');
        animGroup.add(standGroup);

        const yokeBar = markNamedPart(makeMesh('stand_top_yoke', makeRoundedBox(0.125 * S, 0.032 * S, 0.034 * S, 0.009 * S, 2, roleProfile.smoothness), matDarkMetal));
        yokeBar.position.set(0, L.standTopY, L.standTopZ);
        const backPad = makeMesh('stand_backrest_pad', makeRoundedBox(0.118 * S, 0.048 * S, 0.022 * S, 0.008 * S, 2, 2.3), matRubber);
        backPad.position.set(0, L.standTopY, L.standTopZ + 0.016 * S);
        standGroup.add(yokeBar, backPad);

        const footGeo = makeRoundedBox(0.032 * S, 0.024 * S, 0.044 * S, 0.009 * S, 2, 2.4);
        const foamGeo = makeLatheProfile([[0, 0], [0.015 * S, 0], [0.016 * S, 0.010 * S], [0.016 * S, 0.082 * S], [0.014 * S, 0.092 * S], [0, 0.092 * S]], 10);
        foamGeo.rotateX(Math.PI * 0.5);
        const stopGeo = makeRoundedBox(0.022 * S, 0.042 * S, 0.022 * S, 0.008 * S, 2, 2.3);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const fTop = [sgn * 0.052 * S, L.standTopY, L.standTopZ];
            const fBot = [sgn * 0.155 * S, 0.014 * S, 0.022 * S];
            const rBot = [sgn * 0.150 * S, 0.014 * S, -0.205 * S];

            makeStrutBetween(`stand_front_leg_${tag}`, fBot, fTop, L.rLeg, matDarkMetal, { parent: standGroup, embed: 0.010 * S });
            makeStrutBetween(`stand_rear_leg_${tag}`, rBot, fTop, L.rLeg * 0.92, matDarkMetal, { parent: standGroup, embed: 0.010 * S });

            const footF = makeMesh(`stand_foot_front_${tag}`, footGeo, matRubber);
            footF.position.set(fBot[0], 0.012 * S, fBot[2]);
            const footR = makeMesh(`stand_foot_rear_${tag}`, footGeo, matRubber);
            footR.position.set(rBot[0], 0.012 * S, rBot[2]);
            standGroup.add(footF, footR);

            const tCradle = (L.cradleY - fBot[1]) / (fTop[1] - fBot[1]);
            const cx = fBot[0] + (fTop[0] - fBot[0]) * tCradle;
            const cz = fBot[2] + (fTop[2] - fBot[2]) * tCradle;
            const armTip = [sgn * 0.086 * S, L.cradleY, 0.096 * S];

            makeStrutBetween(`stand_cradle_arm_${tag}`, [cx, L.cradleY, cz], armTip, L.rLeg * 0.95, matDarkMetal, { parent: standGroup, embed: 0.010 * S });
            const foam = makeMesh(`stand_cradle_foam_${tag}`, foamGeo, matRubber);
            foam.position.set((cx + armTip[0]) * 0.5, L.cradleY, cz + 0.002 * S);
            foam.rotation.y = Math.atan2(armTip[0] - cx, armTip[2] - cz);
            const stopper = makeMesh(`stand_cradle_stopper_${tag}`, stopGeo, matRubber);
            stopper.position.set(armTip[0], L.cradleY + 0.016 * S, armTip[2] + 0.004 * S);
            standGroup.add(foam, stopper);
        }
        footGeo.dispose();
        foamGeo.dispose();
        stopGeo.dispose();

        makeStrutBetween('stand_front_crossbar', [-0.132 * S, 0.092 * S, 0.010 * S], [0.132 * S, 0.092 * S, 0.010 * S], L.rLeg * 0.85, matDarkMetal, { parent: standGroup, embed: 0.010 * S });
        makeStrutBetween('stand_rear_crossbar', [-0.122 * S, 0.125 * S, -0.154 * S], [0.122 * S, 0.125 * S, -0.154 * S], L.rLeg * 0.80, matDarkMetal, { parent: standGroup, embed: 0.010 * S });
        addAutoCollider(standGroup, { name: 'col_stage_stand', type: 'box', parentNode: animGroup, layer: 'prop' });
    } else {
        for (const sgn of [-1, 1]) {
            const bumper = makeMesh(`uke_floor_bumper_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.026 * S, 0.014 * S, 0.036 * S, 0.005 * S, 1, 2.4), matRubber);
            bumper.position.set(sgn * L.halfW * 0.34, 0.004 * S, 0);
            ukeHost.add(bumper);
        }
    }

    addSocket('grip', ukeHost, [0, L.bodyH + L.neckLen * 0.48, 0], [0, 0, 0], { provides: 'tool' });
    addSocket('top_stack', animGroup, [0, L.totalTopY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(ukeHost, { name: 'col_ukulele_main', type: 'box', parentNode: ukeHost, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}