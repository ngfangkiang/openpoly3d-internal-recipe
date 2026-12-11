// Asset: drum_magazine_high_capacity | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Rig: handheld_showcase | Style: vinyl_chibi tactical
export const meta = {
    id: 'drum_magazine_high_capacity',
    name: 'High-Capacity Drum Magazine',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.30, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'ammo_reload', 'tactical_attachment'],
    sceneTags: ['drum_magazine', 'high_capacity', 'ammo', 'tactical', 'scifi', 'loot', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tactical_slate', options: ['tactical_slate', 'olive_drab', 'desert_sand', 'cyber_obsidian'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        drumStyle: { type: 'select', group: 'structure', default: 'single_drum', options: ['single_drum', 'twin_saddle'] },
        hasSightWindow: { type: 'boolean', group: 'structure', default: true },
        capacityTier: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: '100-Round Tactical Drum', values: { colorway: 'tactical_slate', accentColor: '', drumStyle: 'single_drum', hasSightWindow: true, capacityTier: 1.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: '50-Round Compact Drum', values: { colorway: 'olive_drab', accentColor: '', drumStyle: 'single_drum', hasSightWindow: false, capacityTier: 0.85, nightMode: false, scale: 0.85 } },
        grand_max: { label: '150-Round Twin Saddle Mag', values: { colorway: 'desert_sand', accentColor: '', drumStyle: 'twin_saddle', hasSightWindow: true, capacityTier: 1.15, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night-Ops Tracer Drum', values: { colorway: 'cyber_obsidian', accentColor: '#00E5FF', drumStyle: 'single_drum', hasSightWindow: true, capacityTier: 1.05, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Armored Twin-Drum Shell', values: { colorway: 'tactical_slate', accentColor: '#FF9E2C', drumStyle: 'twin_saddle', hasSightWindow: false, capacityTier: 1.0, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tactical_ammo_crate', 'heavy_assault_carbine', 'reflex_optic_sight', 'armor_plate_carrier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeRecessedPanel, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        mountPivotAtLocal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tactical_slate', 'olive_drab', 'desert_sand', 'cyber_obsidian'], 'tactical_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const drumStyle = pick(options.drumStyle, ['single_drum', 'twin_saddle'], 'single_drum');
    const hasSightWindow = options.hasSightWindow !== undefined ? Boolean(options.hasSightWindow) : true;
    const capacityTier = clamp(options.capacityTier, 0.85, 1.20, 1.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, drumStyle, hasSightWindow, capacityTier, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'loot_pickup', sceneTags: meta.sceneTags, hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        tactical_slate: { body: '#4A525D', rubber: '#262A30', steel: '#8B96A4', led: '#00E5FF', stencil: '#E6EEF8' },
        olive_drab: { body: '#4F5D46', rubber: '#282C26', steel: '#7D8792', led: '#7DFF5B', stencil: '#F2E8C9' },
        desert_sand: { body: '#B59B76', rubber: '#3A352E', steel: '#858E99', led: '#FF9E2C', stencil: '#2B2620' },
        cyber_obsidian: { body: '#2D323C', rubber: '#1C1F26', steel: '#9AA8B8', led: '#00E5FF', stencil: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.tactical_slate;
    const ledHex = resolveHex(accentColor, pal.led);
    const isTwin = drumStyle === 'twin_saddle';

    const rDrumBase = (isTwin ? 0.118 : 0.146) * S * capacityTier;
    const drumDepthVal = (isTwin ? 0.114 : 0.128) * S * (0.90 + 0.10 * capacityTier);
    const basePadHVal = 0.022 * S;
    const drumCenterYVal = basePadHVal + rDrumBase * 0.94;
    const towerWVal = 0.092 * S;
    const towerDVal = 0.108 * S;
    const towerBaseYVal = drumCenterYVal + rDrumBase * (isTwin ? 0.56 : 0.68);
    const towerHVal = 0.168 * S;

    const L = strictLayout({
        S,
        isTwin,
        rDrum: rDrumBase,
        drumDepth: drumDepthVal,
        drumHalfD: drumDepthVal * 0.5,
        saddleOffsetX: isTwin ? rDrumBase * 0.98 : 0,
        basePadH: basePadHVal,
        drumCenterY: drumCenterYVal,
        towerW: towerWVal,
        towerD: towerDVal,
        towerBaseY: towerBaseYVal,
        towerH: towerHVal,
        towerMidY: towerBaseYVal + towerHVal * 0.5,
        towerTopY: towerBaseYVal + towerHVal,
        rHub: rDrumBase * 0.36,
        rWindow: rDrumBase * 0.72,
        rShell: 0.0115 * S,
        rBolt: 0.0075 * S
    });

    const matBody = makeMat('mat_drum_body', 'primary_surface', {
        color: pal.body, roughness: 0.54, metalness: 0.08, microKind: 'panel_lines'
    });
    const matRubber = makeMat('mat_drum_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matSteel = makeMat('mat_drum_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDarkSteel = makeMat('mat_drum_dark_steel', 'metal_hardware', {
        color: '#3A414A', roughness: 0.32, metalness: 0.52, hdrMetalness: 0.84
    });
    const matBrass = makeMat('mat_drum_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matCopper = makeMat('mat_drum_copper', 'secondary_trim', {
        color: '#C87544', roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matGlass = makeMat('mat_drum_glass', 'glass_clear', {
        color: '#D8F3FF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.34, side: THREE.FrontSide, depthWrite: false
    });
    const matLed = makeMat('mat_drum_led', 'emissive_core', {
        color: ledHex, roughness: 0.16, metalness: 0.06,
        emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: ledHex, dayEmissiveIntensity: 0.35,
        nightEmissive: ledHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matTowerDecal = makeCanvasDecal('mat_drum_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.stencil;
        ctx.fillStyle = pal.stencil;
        ctx.lineWidth = 10;
        ctx.strokeRect(24, 24, w - 48, h - 48);
        ctx.fillRect(24, 24, w - 48, 56);
        ctx.fillStyle = pal.body;
        ctx.font = 'bold 34px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(isTwin ? 'TWIN-SADDLE' : 'HI-CAP DRUM', w * 0.5, 54, w - 72);
        ctx.fillStyle = pal.stencil;
        ctx.font = 'bold 84px monospace';
        ctx.fillText(isTwin ? '150' : '100', w * 0.5, h * 0.48, w - 72);
        ctx.font = 'bold 36px monospace';
        ctx.fillText('5.56 MM', w * 0.5, h * 0.72, w - 72);
        for (let i = 0; i < 5; i++) {
            const bx = 56 + i * ((w - 112) / 5);
            ctx.fillRect(bx, h - 78, 42, 26);
        }
    }, { width: 512, height: 512, roughness: 0.45, metalness: 0.05 });

    const matRearDialDecal = makeCanvasDecal('mat_drum_rear_dial', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.fillStyle = '#2B3038';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 14;
        ctx.beginPath();
        ctx.arc(cx, cy, r - 18, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#E6EEF8';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.62, -Math.PI * 0.75, Math.PI * 0.45);
        ctx.stroke();
        ctx.fillStyle = '#E6EEF8';
        ctx.font = 'bold 42px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('WIND CW', cx, cy, w * 0.62);
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.36, metalness: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tactical_slate;
        const glow = rHex(applied.accentColor, p.led);
        if (matByName.mat_drum_body) matByName.mat_drum_body.color.set(p.body);
        if (matByName.mat_drum_rubber) matByName.mat_drum_rubber.color.set(p.rubber);
        if (matByName.mat_drum_steel) matByName.mat_drum_steel.color.set(p.steel);
        if (matByName.mat_drum_led) {
            matByName.mat_drum_led.color.set(glow);
            setDayEmissive(matByName.mat_drum_led, glow, 0.35);
            setNightEmissive(matByName.mat_drum_led, glow, 1.45);
        }
    });

    const drumXs = isTwin ? [-L.saddleOffsetX, L.saddleOffsetX] : [0];
    const halfD = L.drumHalfD;
    const drumProfile = [
        [0, -halfD],
        [L.rDrum * 0.74, -halfD],
        [L.rDrum * 0.88, -halfD * 0.90],
        [L.rDrum * 0.96, -halfD * 0.72],
        [L.rDrum, -halfD * 0.46],
        [L.rDrum, halfD * 0.46],
        [L.rDrum * 0.96, halfD * 0.72],
        [L.rDrum * 0.88, halfD * 0.90],
        [L.rDrum * 0.74, halfD],
        [0, halfD]
    ];
    const drumGeo = bakeConvexEdgeHighlight(makeLatheProfile(drumProfile, 28));
    const flangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rDrum * 0.74, 0],
        [L.rDrum * 0.90, 0],
        [L.rDrum * 0.86, 0.012 * S],
        [L.rDrum * 0.76, 0.012 * S]
    ], 24));
    const rearCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rDrum * 0.62, 0],
        [L.rDrum * 0.64, 0.010 * S],
        [L.rDrum * 0.56, 0.014 * S],
        [0, 0.014 * S]
    ], 22));
    const ribGeo = makeRoundedBox(0.022 * S, 0.020 * S, L.drumDepth * 0.78, 0.005 * S, 2, 2.3);
    const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.012 * S, 6);
    const shellCaseGeo = makeLatheProfile([
        [0, 0], [L.rShell, 0], [L.rShell, 0.026 * S], [L.rShell * 0.78, 0.032 * S], [0, 0.032 * S]
    ], 10);
    const bulletTipGeo = makeLatheProfile([
        [0, 0], [L.rShell * 0.76, 0], [L.rShell * 0.66, 0.010 * S], [0, 0.022 * S]
    ], 10);

    let primaryRearCap = null;

    for (const [idx, dx] of drumXs.entries()) {
        const tag = isTwin ? (idx === 0 ? 'l' : 'r') : 'main';
        const drumMesh = markNamedPart(makeMesh(`drum_housing_${tag}`, drumGeo, matBody));
        drumMesh.position.set(dx, L.drumCenterY, 0);
        drumMesh.rotation.x = Math.PI * 0.5;
        animGroup.add(drumMesh);

        const frontFlange = makeMesh(`drum_front_flange_${tag}`, flangeGeo, matDarkSteel);
        frontFlange.position.set(dx, L.drumCenterY, halfD - 0.004 * S);
        frontFlange.rotation.x = Math.PI * 0.5;
        animGroup.add(frontFlange);

        const rearFlange = makeMesh(`drum_rear_flange_${tag}`, flangeGeo, matDarkSteel);
        rearFlange.position.set(dx, L.drumCenterY, -halfD + 0.004 * S);
        rearFlange.rotation.x = -Math.PI * 0.5;
        animGroup.add(rearFlange);

        const rearCap = markNamedPart(makeMesh(`drum_rear_plate_${tag}`, rearCapGeo, matSteel));
        rearCap.position.set(dx, L.drumCenterY, -halfD - 0.002 * S);
        rearCap.rotation.x = -Math.PI * 0.5;
        animGroup.add(rearCap);
        if (idx === 0) primaryRearCap = rearCap;

        for (let b = 0; b < 6; b++) {
            const ang = (b / 6) * Math.PI * 2 + Math.PI / 6;
            const rb = L.rDrum * 0.52;
            const rearBolt = makeMesh(`drum_rear_bolt_${tag}_${b + 1}`, boltGeo, matDarkSteel);
            rearBolt.position.set(dx + Math.cos(ang) * rb, L.drumCenterY + Math.sin(ang) * rb, -halfD - 0.012 * S);
            rearBolt.rotation.x = Math.PI * 0.5;
            animGroup.add(rearBolt);

            const frontBolt = makeMesh(`drum_front_bolt_${tag}_${b + 1}`, boltGeo, matBrass);
            frontBolt.position.set(dx + Math.cos(ang) * (L.rDrum * 0.82), L.drumCenterY + Math.sin(ang) * (L.rDrum * 0.82), halfD + 0.006 * S);
            frontBolt.rotation.x = Math.PI * 0.5;
            animGroup.add(frontBolt);
        }

        const ribCount = 10;
        for (let r = 0; r < ribCount; r++) {
            const ang = (r / ribCount) * Math.PI * 2;
            const sy = Math.sin(ang);
            const cx = Math.cos(ang);
            if (sy > 0.72 || sy < -0.78) continue;
            if (isTwin && ((idx === 0 && cx > 0.55) || (idx === 1 && cx < -0.55))) continue;
            const rib = makeMesh(`drum_bumper_rib_${tag}_${r + 1}`, ribGeo, matRubber);
            rib.position.set(dx + cx * (L.rDrum - 0.002 * S), L.drumCenterY + sy * (L.rDrum - 0.002 * S), 0);
            rib.rotation.z = ang;
            animGroup.add(rib);
        }

        if (hasSightWindow) {
            const cavGeo = makeLatheProfile([
                [0, 0], [L.rWindow * 0.96, 0], [L.rWindow * 0.96, 0.008 * S], [0, 0.008 * S]
            ], 20);
            const cavityBack = makeMesh(`drum_window_cavity_${tag}`, cavGeo, matRubber);
            cavityBack.position.set(dx, L.drumCenterY, halfD - 0.006 * S);
            cavityBack.rotation.x = Math.PI * 0.5;
            animGroup.add(cavityBack);
            cavGeo.dispose();

            const roundCount = isTwin ? 8 : 10;
            const rRing = L.rWindow * 0.68;
            for (let c = 0; c < roundCount; c++) {
                const ang = (c / roundCount) * Math.PI * 2;
                const rx = dx + Math.cos(ang) * rRing;
                const ry = L.drumCenterY + Math.sin(ang) * rRing;
                const casing = makeMesh(`drum_round_case_${tag}_${c + 1}`, shellCaseGeo, matBrass, false);
                casing.position.set(rx, ry, halfD - 0.010 * S);
                casing.rotation.x = Math.PI * 0.5;
                animGroup.add(casing);

                const tip = makeMesh(`drum_round_tip_${tag}_${c + 1}`, bulletTipGeo, matCopper, false);
                tip.position.set(rx, ry, halfD + 0.003 * S);
                tip.rotation.x = Math.PI * 0.5;
                animGroup.add(tip);
            }

            const lensGeo = makeLatheProfile([
                [0, 0], [L.rWindow * 0.95, 0], [L.rWindow * 0.95, 0.005 * S],
                [L.rWindow * 0.72, 0.011 * S], [0, 0.013 * S]
            ], 22);
            const lens = markNamedPart(makeMesh(`drum_sight_glass_${tag}`, lensGeo, matGlass, false));
            lens.position.set(dx, L.drumCenterY, halfD + 0.005 * S);
            lens.rotation.x = Math.PI * 0.5;
            animGroup.add(lens);
            lensGeo.dispose();

            const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
                [L.rWindow * 0.88, 0], [L.rWindow * 1.04, 0],
                [L.rWindow * 1.02, 0.016 * S], [L.rWindow * 0.90, 0.016 * S]
            ], 24));
            const bezel = makeMesh(`drum_window_bezel_${tag}`, bezelGeo, matSteel);
            bezel.position.set(dx, L.drumCenterY, halfD + 0.001 * S);
            bezel.rotation.x = Math.PI * 0.5;
            animGroup.add(bezel);
            bezelGeo.dispose();
        } else {
            const armorCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
                [0, 0], [L.rWindow * 0.96, 0], [L.rWindow * 0.90, 0.014 * S], [0, 0.016 * S]
            ], 22));
            const armorCap = makeMesh(`drum_armor_cover_${tag}`, armorCapGeo, matDarkSteel);
            armorCap.position.set(dx, L.drumCenterY, halfD + 0.001 * S);
            armorCap.rotation.x = Math.PI * 0.5;
            animGroup.add(armorCap);
            armorCapGeo.dispose();
        }
    }

    drumGeo.dispose();
    flangeGeo.dispose();
    rearCapGeo.dispose();
    ribGeo.dispose();
    boltGeo.dispose();

    if (isTwin) {
        const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(
            L.saddleOffsetX * 1.52, L.rDrum * 0.92, L.drumDepth * 0.86, 0.014 * S, 2, 2.3
        ));
        const yokeMesh = markNamedPart(makeMesh('drum_saddle_yoke', yokeGeo, matDarkSteel));
        yokeMesh.position.set(0, L.drumCenterY + L.rDrum * 0.24, 0);
        animGroup.add(yokeMesh);
        yokeGeo.dispose();
    }

    const padW = isTwin ? (L.saddleOffsetX * 2 + L.rDrum * 0.92) : L.rDrum * 1.18;
    const basePadGeo = makeRoundedBox(padW, L.basePadH, L.drumDepth * 0.92, 0.006 * S, 2, 2.4);
    const basePad = markNamedPart(makeMesh('drum_base_bumper', basePadGeo, matRubber));
    basePad.position.set(0, L.basePadH * 0.5, 0);
    animGroup.add(basePad);
    basePadGeo.dispose();

    for (const dx of drumXs) {
        for (const sgn of [-1, 1]) {
            const cheekGeo = makeRoundedBox(0.028 * S, 0.036 * S, L.drumDepth * 0.84, 0.005 * S, 2, 2.3);
            const cheek = makeMesh(`drum_base_cheek_${dx < 0 ? 'l' : dx > 0 ? 'r' : 'c'}_${sgn < 0 ? 'a' : 'b'}`, cheekGeo, matRubber);
            cheek.position.set(dx + sgn * L.rDrum * 0.44, L.basePadH + 0.012 * S, 0);
            cheek.rotation.z = -sgn * 0.38;
            animGroup.add(cheek);
            cheekGeo.dispose();
        }
    }

    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.towerW * 1.24, 0.034 * S, L.towerD * 1.20, 0.008 * S, 2, 2.3
    ));
    const collar = markNamedPart(makeMesh('feed_tower_collar', collarGeo, matSteel));
    collar.position.set(0, L.towerBaseY + 0.014 * S, 0);
    animGroup.add(collar);
    collarGeo.dispose();

    const towerGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.towerW, L.towerH, L.towerD, 0.010 * S, 2, 2.3, 0.94
    ));
    const towerBody = markNamedPart(makeMesh('feed_tower_body', towerGeo, matBody));
    towerBody.position.set(0, L.towerMidY, 0);
    animGroup.add(towerBody);
    towerGeo.dispose();

    for (const sgn of [-1, 1]) {
        const sidePanelGeo = makeRecessedPanel(
            0.012 * S, L.towerH * 0.56, L.towerD * 0.64, 0.008 * S, 0.006 * S, 0.002 * S,
            { upAxis: sgn > 0 ? '+x' : '-x' }
        );
        const sidePanel = makeMesh(`feed_tower_grip_${sgn > 0 ? 'l' : 'r'}`, sidePanelGeo, matRubber);
        sidePanel.position.set(sgn * (L.towerW * 0.48), L.towerMidY + 0.006 * S, 0);
        animGroup.add(sidePanel);
        sidePanelGeo.dispose();
    }

    const lipPts = [
        [-0.014 * S, 0], [0.014 * S, 0], [0.012 * S, 0.022 * S],
        [0.004 * S, 0.028 * S], [-0.008 * S, 0.024 * S]
    ];
    const lipGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(lipPts, L.towerD * 0.84, 0.002 * S, { axis: 'z', bevelSegments: 2 }));
    for (const sgn of [-1, 1]) {
        const lip = makeMesh(`feed_lip_${sgn > 0 ? 'l' : 'r'}`, lipGeo, matSteel);
        lip.position.set(sgn * (L.towerW * 0.34), L.towerTopY - 0.004 * S, 0);
        lip.scale.x = sgn;
        animGroup.add(lip);
    }
    lipGeo.dispose();

    const followerGeo = makeRoundedBox(L.towerW * 0.56, 0.016 * S, L.towerD * 0.72, 0.003 * S, 1, 2.3);
    const follower = makeMesh('feed_follower_plate', followerGeo, matLed);
    follower.position.set(0, L.towerTopY - 0.004 * S, 0);
    animGroup.add(follower);
    followerGeo.dispose();

    const topRoundCase = markNamedPart(makeMesh('top_chamber_casing', shellCaseGeo, matBrass));
    topRoundCase.position.set(0, L.towerTopY + 0.014 * S, -0.024 * S);
    topRoundCase.rotation.x = Math.PI * 0.5;
    topRoundCase.scale.set(1.25, 1.85, 1.25);
    animGroup.add(topRoundCase);

    const topRoundTip = makeMesh('top_chamber_bullet', bulletTipGeo, matCopper);
    topRoundTip.position.set(0, L.towerTopY + 0.014 * S, 0.032 * S);
    topRoundTip.rotation.x = Math.PI * 0.5;
    topRoundTip.scale.set(1.25, 1.65, 1.25);
    animGroup.add(topRoundTip);

    shellCaseGeo.dispose();
    bulletTipGeo.dispose();

    const latchPts = [
        [0, 0], [0.022 * S, 0.004 * S], [0.026 * S, 0.044 * S],
        [0.014 * S, 0.056 * S], [0, 0.052 * S]
    ];
    const latchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(latchPts, 0.036 * S, 0.003 * S, { axis: 'x', bevelSegments: 2 }));
    const rearLatch = markNamedPart(makeMesh('rear_release_latch', latchGeo, matSteel));
    rearLatch.position.set(0, L.towerBaseY + 0.020 * S, -L.towerD * 0.5 - 0.002 * S);
    rearLatch.rotation.y = Math.PI;
    animGroup.add(rearLatch);
    latchGeo.dispose();

    const winderZ = isTwin ? (halfD * 0.86 + 0.004 * S) : (halfD + 0.014 * S);
    const winderY = isTwin ? (L.drumCenterY + L.rDrum * 0.24) : L.drumCenterY;
    const winderPivot = markNamedPart(mountPivotAtLocal('winder_pivot', animGroup, [0, winderY, winderZ], {
        role: 'rotary_dial',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] }
    }));

    const hubGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rHub, 0], [L.rHub * 0.94, 0.018 * S], [L.rHub * 0.68, 0.026 * S], [0, 0.028 * S]
    ], 18));
    const hubMesh = makeMesh('winder_hub_cap', hubGeo, matSteel);
    hubMesh.rotation.x = Math.PI * 0.5;
    winderPivot.add(hubMesh);
    hubGeo.dispose();

    const keyBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.rHub * 1.95, 0.020 * S, 0.016 * S, 0.004 * S, 2, 2.3
    ));
    const keyBar = makeMesh('winder_tension_key', keyBarGeo, matDarkSteel);
    keyBar.position.set(0, 0, 0.024 * S);
    winderPivot.add(keyBar);
    keyBarGeo.dispose();

    const keyPinGeo = makeLatheProfile([
        [0, 0], [0.012 * S, 0], [0.010 * S, 0.012 * S], [0, 0.012 * S]
    ], 12);
    const keyPin = makeMesh('winder_center_pin', keyPinGeo, matBrass);
    keyPin.position.set(0, 0, 0.026 * S);
    keyPin.rotation.x = Math.PI * 0.5;
    winderPivot.add(keyPin);
    keyPinGeo.dispose();

    const counterBezelGeo = makeRecessedPanel(
        L.towerW * 0.66, 0.044 * S, 0.014 * S, 0.006 * S, 0.007 * S, 0.002 * S, { upAxis: '-z' }
    );
    const counterBezel = makeMesh('rear_counter_housing', counterBezelGeo, matDarkSteel);
    counterBezel.position.set(0, L.towerTopY - 0.036 * S, -L.towerD * 0.5 - 0.004 * S);
    animGroup.add(counterBezel);
    counterBezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.towerTopY - 0.036 * S, -L.towerD * 0.5 - 0.008 * S], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-15, 15] }
    }));

    const segGeo = makeRoundedBox(0.009 * S, 0.022 * S, 0.006 * S, 0.0015 * S, 1, 2.4);
    for (let i = 0; i < 4; i++) {
        const seg = makeMesh(`ammo_counter_led_${i + 1}`, segGeo, matLed, false);
        seg.position.set((-1.5 + i) * 0.013 * S, 0, 0);
        corePivot.add(seg);
    }
    segGeo.dispose();

    mountSurfaceDecal('decal_tower_stencil', towerBody, matTowerDecal, [L.towerW * 0.78, L.towerH * 0.64], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });
    if (primaryRearCap) {
        mountSurfaceDecal('decal_rear_dial', primaryRearCap, matRearDialDecal, [L.rDrum * 0.88, L.rDrum * 0.88], {
            face: '-z', shape: 'circle', surfaceOffset: 0.0045
        });
    }

    addSocket('pickup_center', animGroup, [0, L.drumCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_drum_mag_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}