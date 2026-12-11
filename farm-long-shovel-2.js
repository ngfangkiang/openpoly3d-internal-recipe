// Asset: farm_long_shovel | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl_chibi long-handled farm shovel with curved lofted steel scoop, rolled foot-step treads,
// forged socket ferrule, spiral leather grip wrap, selectable D/T/straight handle, and skinned wrist loop.

export const meta = {
    id: 'farm_long_shovel',
    name: 'Farm Long Shovel',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.78, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'farming_tool', 'energy_core'],
    sceneTags: ['tool', 'shovel', 'spade', 'farm', 'agriculture', 'gardening', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'forged_steel', options: ['forged_steel', 'weathered_iron', 'harvest_brass'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 1.08, min: 0.88, max: 1.28, step: 0.08 },
        bladeWidth: { type: 'number', group: 'proportion', default: 0.28, min: 0.22, max: 0.36, step: 0.02 },
        handleStyle: { type: 'select', group: 'structure', default: 'd_grip', options: ['d_grip', 't_bar', 'straight_knob'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Homestead D-Grip Shovel', values: { finish: 'forged_steel', accentColor: '', shaftLength: 1.08, bladeWidth: 0.28, handleStyle: 'd_grip', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Garden Planting Spade', values: { finish: 'weathered_iron', accentColor: '', shaftLength: 0.88, bladeWidth: 0.22, handleStyle: 'straight_knob', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand Harvest Spade', values: { finish: 'harvest_brass', accentColor: '', shaftLength: 1.28, bladeWidth: 0.36, handleStyle: 'd_grip', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Lantern-Charm Night Shovel', values: { finish: 'forged_steel', accentColor: '#FF9E2C', shaftLength: 1.12, bladeWidth: 0.28, handleStyle: 'd_grip', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Orchard T-Bar Trencher', values: { finish: 'weathered_iron', accentColor: '#56A846', shaftLength: 1.00, bladeWidth: 0.32, handleStyle: 't_bar', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['farm_pitchfork', 'wooden_wheelbarrow', 'farm_watering_can', 'stylized_barn_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeLatheProfile, makeLoftSurface,
        makeBeveledExtrude, makeRoundedBox, makeTaperedTube, makeStrutBetween,
        makeFaceted, makeSkinnedTube, wrapRibbonOnSurface,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['forged_steel', 'weathered_iron', 'harvest_brass'], 'forged_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 0.88, 1.28, 1.08);
    const bladeWidth = clamp(options.bladeWidth, 0.22, 0.36, 0.28);
    const handleStyle = pick(options.handleStyle, ['d_grip', 't_bar', 'straight_knob'], 'd_grip');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ finish, accentColor, shaftLength, bladeWidth, handleStyle, nightMode, scale: S });

    const rarityMap = { weathered_iron: 'common', forged_steel: 'rare', harvest_brass: 'epic' };
    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: rarityMap[finish] || 'rare' });

    const PALETTES = {
        forged_steel: { blade: '#B8C4D0', socket: '#3A414A', brass: '#D4A24C', wood: '#9C6B3F', leather: '#5A3A22', soil: '#524032', glow: '#FF9E2C' },
        weathered_iron: { blade: '#8894A0', socket: '#2E343D', brass: '#B6863E', wood: '#7D5430', leather: '#462D1C', soil: '#453529', glow: '#F2A93B' },
        harvest_brass: { blade: '#DCE4EC', socket: '#463C34', brass: '#E2B456', wood: '#AD7846', leather: '#6E4326', soil: '#5B4533', glow: '#FFAE38' }
    };
    const pal = PALETTES[finish] || PALETTES.forged_steel;
    const glowHex = resolveHex(accentColor, pal.glow);

    const shaftLen = shaftLength * S;
    const yButt = -0.38 * shaftLen;
    const yNeck = 0.62 * shaftLen;
    const yBladeBase = yNeck + 0.13 * S;
    const bladeLen = 0.39 * S;

    const L = strictLayout({
        S,
        shaftLen,
        yButt,
        yNeck,
        socketLen: 0.22 * S,
        yBladeBase,
        bladeLen,
        yBladeTip: yBladeBase + bladeLen,
        bladeW: bladeWidth * S,
        bladeThick: 0.017 * S,
        rShaft: 0.023 * S,
        rSocketBot: 0.029 * S,
        rSocketTop: 0.036 * S,
        dGripW: 0.145 * S,
        dGripH: 0.155 * S,
        rGripBar: 0.019 * S,
        rRiv: 0.0085 * S
    });

    const matBlade = makeMat('mat_shovel_blade', 'metal_hardware', { color: pal.blade, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matSocket = makeMat('mat_shovel_socket', 'metal_hardware', { color: pal.socket, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84 });
    const matBrass = makeMat('mat_shovel_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88 });
    const matWood = makeMat('mat_shovel_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood' });
    const matLeather = makeMat('mat_shovel_leather', 'secondary_trim', { color: pal.leather, roughness: 0.76, metalness: 0.04, microKind: 'leather' });
    const matSoil = makeMat('mat_shovel_soil', 'stone_mineral', { color: pal.soil, roughness: 0.88, metalness: 0.02, microKind: 'stone' });
    const matCharm = makeMat('mat_shovel_charm', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.42 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.42, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.forged_steel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_shovel_blade) matByName.mat_shovel_blade.color.set(p.blade);
        if (matByName.mat_shovel_socket) matByName.mat_shovel_socket.color.set(p.socket);
        if (matByName.mat_shovel_brass) matByName.mat_shovel_brass.color.set(p.brass);
        if (matByName.mat_shovel_wood) matByName.mat_shovel_wood.color.set(p.wood);
        if (matByName.mat_shovel_leather) matByName.mat_shovel_leather.color.set(p.leather);
        if (matByName.mat_shovel_soil) matByName.mat_shovel_soil.color.set(p.soil);
        if (matByName.mat_shovel_charm) {
            matByName.mat_shovel_charm.color.set(g);
            setDayEmissive(matByName.mat_shovel_charm, g, 0.28);
            setNightEmissive(matByName.mat_shovel_charm, g, 1.42);
        }
    });

    // 1. Sculpted Ergonomic Ashwood Shaft (watertight lathe with subtle palm swells)
    const shaftGeo = makeLatheProfile([
        [0, L.yButt - 0.01 * S],
        [L.rShaft * 0.96, L.yButt - 0.01 * S],
        [L.rShaft * 1.06, L.yButt + 0.08 * S],
        [L.rShaft * 0.95, -0.14 * S],
        [L.rShaft * 1.08, 0.0],
        [L.rShaft * 0.96, 0.16 * S],
        [L.rShaft * 1.02, L.yNeck - 0.10 * S],
        [L.rShaft * 1.14, L.yNeck + 0.03 * S],
        [0, L.yNeck + 0.03 * S]
    ], 16);
    const shaftMesh = markNamedPart(makeMesh('shovel_wood_shaft', shaftGeo, matWood));
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    // 2. Primary Grip Spiral Leather Wrap & Brass Keeper Rings (centered at y = 0)
    const gripWrapGeo = wrapRibbonOnSurface(
        (y) => L.rShaft * (1.02 + 0.06 * Math.cos((y / (0.12 * S)) * Math.PI * 0.5)),
        -0.115 * S, 0.115 * S,
        { turns: 4.5, samples: 44, thickness: 0.0055 * S, width: 0.024 * S, embed: 0.002 * S, profile: 'strap' }
    );
    const gripWrap = markNamedPart(makeMesh('shovel_grip_wrap', gripWrapGeo, matLeather));
    animGroup.add(gripWrap);
    gripWrapGeo.dispose();

    for (const [idx, ry] of [-0.122 * S, 0.122 * S].entries()) {
        const ringGeo = makeLatheProfile([
            [0, -0.010 * S], [L.rShaft * 1.12, -0.010 * S],
            [L.rShaft * 1.24, -0.004 * S], [L.rShaft * 1.24, 0.004 * S],
            [L.rShaft * 1.12, 0.010 * S], [0, 0.010 * S]
        ], 14);
        const ring = makeMesh(`shovel_grip_ring_${idx}`, ringGeo, matBrass);
        ring.position.set(0, ry, 0);
        animGroup.add(ring);
        ringGeo.dispose();
    }

    // 3. Secondary Offhand Grip Pad (lower shaft for two-handed ergonomics)
    const offhandWrapGeo = wrapRibbonOnSurface(
        L.rShaft * 1.02, -0.32 * S, -0.20 * S,
        { turns: 2.5, samples: 28, thickness: 0.0048 * S, width: 0.022 * S, embed: 0.002 * S, profile: 'strap' }
    );
    animGroup.add(makeMesh('shovel_offhand_wrap', offhandWrapGeo, matLeather));
    offhandWrapGeo.dispose();

    // 4. Forged Iron Socket Ferrule, Brass Collar Bands & Maker's Stamp Plaque
    const socketGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.yNeck - 0.065 * S],
        [L.rSocketBot, L.yNeck - 0.065 * S],
        [L.rSocketBot * 1.12, L.yNeck - 0.045 * S],
        [L.rSocketBot * 1.05, L.yNeck + 0.02 * S],
        [L.rSocketTop * 1.04, L.yNeck + 0.11 * S],
        [L.rSocketTop * 1.18, L.yNeck + 0.155 * S],
        [0, L.yNeck + 0.155 * S]
    ], 16), 0.12);
    const socketMesh = markNamedPart(makeMesh('shovel_steel_socket', socketGeo, matSocket));
    animGroup.add(socketMesh);
    socketGeo.dispose();

    for (const [idx, by] of [L.yNeck - 0.048 * S, L.yNeck + 0.045 * S].entries()) {
        const bandR = idx === 0 ? L.rSocketBot * 1.18 : L.rSocketTop * 1.04;
        const bandGeo = makeLatheProfile([
            [0, -0.012 * S], [bandR * 0.94, -0.012 * S],
            [bandR, -0.006 * S], [bandR, 0.006 * S],
            [bandR * 0.94, 0.012 * S], [0, 0.012 * S]
        ], 16);
        const band = makeMesh(`shovel_collar_band_${idx}`, bandGeo, matBrass);
        band.position.set(0, by, 0);
        animGroup.add(band);
        bandGeo.dispose();
    }

    // Badge plaque on front (+Z) of socket for unobstructed maker's stamp decal
    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.054 * S, 0.014 * S, 0.004 * S, 2, 2.4));
    const plaqueMesh = markNamedPart(makeMesh('shovel_stamp_plaque', plaqueGeo, matBrass));
    plaqueMesh.position.set(0, L.yNeck + 0.095 * S, L.rSocketTop * 0.92);
    animGroup.add(plaqueMesh);
    plaqueGeo.dispose();

    const stampMat = makeCanvasDecal('mat_shovel_stamp', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.socket;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = pal.brass;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.16);
        ctx2d.lineTo(w * 0.68, h * 0.44);
        ctx2d.lineTo(w * 0.5, h * 0.70);
        ctx2d.lineTo(w * 0.32, h * 0.44);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('FARM', w * 0.5, h * 0.87, w * 0.78);
    }, { width: 256, height: 256, roughness: 0.32, metalness: 0.35 });
    mountSurfaceDecal('shovel_maker_stamp', plaqueMesh, stampMat, [0.036 * S, 0.044 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 5. Harvest Amber Charm Bezel & core_pivot (localized <= 10% night emissive focal accent)
    const bezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.034 * S, 0.030 * S, 0.006 * S, 2, 2.4));
    const bezelMesh = makeMesh('shovel_charm_bezel', bezelGeo, matBrass);
    bezelMesh.position.set(L.rSocketTop * 1.02, L.yNeck + 0.045 * S, 0);
    animGroup.add(bezelMesh);
    bezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [L.rSocketTop * 1.32, L.yNeck + 0.045 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['x'],
        idleMotion: { spinRpm: 14, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const charmGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.017 * S, 0)), 0.14);
    corePivot.add(makeMesh('shovel_harvest_charm', charmGeo, matCharm, false));
    charmGeo.dispose();

    // 6. Sculpted Curved Lofted Steel Shovel Scoop Blade (watertight concave dish + pointed digging tip)
    const makeScoopSection = (halfW, dishZ, thickZ) => {
        const pts = [];
        const n = 6;
        for (let i = 0; i <= n; i++) {
            const f = -1 + (2 * i) / n;
            const u = f * halfW;
            const vMid = dishZ * f * f;
            pts.push([u, vMid + thickZ * 0.5]);
        }
        for (let i = n; i >= 0; i--) {
            const f = -1 + (2 * i) / n;
            const u = f * halfW;
            const vMid = dishZ * f * f;
            pts.push([u, vMid - thickZ * 0.5]);
        }
        return pts;
    };

    const scoopPath = [
        [0, L.yBladeBase, 0.0],
        [0, L.yBladeBase + L.bladeLen * 0.20, 0.012 * S],
        [0, L.yBladeBase + L.bladeLen * 0.52, 0.022 * S],
        [0, L.yBladeBase + L.bladeLen * 0.82, 0.030 * S],
        [0, L.yBladeTip, 0.038 * S]
    ];
    const scoopStations = [
        { t: 0.00, profile: makeScoopSection(L.bladeW * 0.47, 0.032 * S, L.bladeThick * 1.18), scale: 1 },
        { t: 0.18, profile: makeScoopSection(L.bladeW * 0.50, 0.040 * S, L.bladeThick * 1.05), scale: 1 },
        { t: 0.52, profile: makeScoopSection(L.bladeW * 0.46, 0.035 * S, L.bladeThick * 0.94), scale: 1 },
        { t: 0.82, profile: makeScoopSection(L.bladeW * 0.30, 0.020 * S, L.bladeThick * 0.80), scale: 1 },
        { t: 1.00, profile: makeScoopSection(L.bladeW * 0.065, 0.004 * S, L.bladeThick * 0.56), scale: 1 }
    ];
    const bladeGeo = bakeConvexEdgeHighlight(makeLoftSurface(scoopPath, scoopStations, {
        tubularSeg: 16, radialSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
    }), 0.16);
    const bladeMesh = markNamedPart(makeMesh('shovel_scoop_blade', bladeGeo, matBlade));
    animGroup.add(bladeMesh);
    bladeGeo.dispose();

    // 7. Rolled Foot-Step Treads & Anti-Slip Ribs (left & right blade shoulders)
    const stepW = L.bladeW * 0.40;
    for (const sx of [-1, 1]) {
        const side = sx > 0 ? 'l' : 'r';
        const stepGeo = bakeConvexEdgeHighlight(makeRoundedBox(stepW, 0.024 * S, 0.046 * S, 0.007 * S, 2, 2.4));
        const stepMesh = markNamedPart(makeMesh(`shovel_foot_step_${side}`, stepGeo, matSocket));
        stepMesh.position.set(sx * (L.bladeW * 0.27), L.yBladeBase + 0.004 * S, 0.022 * S);
        stepMesh.rotation.z = sx * 0.08;
        animGroup.add(stepMesh);
        stepGeo.dispose();

        for (let tIdx = 0; tIdx < 3; tIdx++) {
            const ribGeo = makeRoundedBox(0.012 * S, 0.010 * S, 0.036 * S, 0.003 * S, 2, 2.3);
            const rib = makeMesh(`shovel_step_rib_${side}_${tIdx}`, ribGeo, matBrass);
            rib.position.set(sx * (L.bladeW * (0.16 + tIdx * 0.105)), L.yBladeBase - 0.008 * S, 0.024 * S);
            animGroup.add(rib);
            ribGeo.dispose();
        }
    }

    // 8. Forged Center Reinforcement Frog / Spine Rib (front & back structural bridge)
    const frogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.028 * S, -0.02 * S],
        [0.028 * S, -0.02 * S],
        [0.022 * S, L.bladeLen * 0.28],
        [0.008 * S, L.bladeLen * 0.48],
        [-0.008 * S, L.bladeLen * 0.48],
        [-0.022 * S, L.bladeLen * 0.28]
    ], 0.056 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.14);
    const frogMesh = markNamedPart(makeMesh('shovel_center_frog', frogGeo, matSocket));
    frogMesh.position.set(0, L.yBladeBase, 0.004 * S);
    frogMesh.rotation.x = 0.055;
    animGroup.add(frogMesh);
    frogGeo.dispose();

    // Subtle loam soil clod detail tucked on lower scoop heel for storytelling texture
    const soilGeo = makeRoundedBox(L.bladeW * 0.26, 0.042 * S, 0.012 * S, 0.005 * S, 2, 2.2);
    const soilAccent = makeMesh('shovel_soil_trace', soilGeo, matSoil);
    soilAccent.position.set(-L.bladeW * 0.12, L.yBladeBase + L.bladeLen * 0.64, 0.034 * S);
    soilAccent.rotation.z = 0.22;
    animGroup.add(soilAccent);
    soilGeo.dispose();

    // Chunky Domed Rivets on Socket & Center Frog (both +Z and -Z for back-3/4 polish)
    const rivGeo = new THREE.SphereGeometry(L.rRiv, 8, 6);
    const rivetCoords = [
        [0, L.yNeck - 0.015 * S, L.rSocketBot * 1.02],
        [0, L.yNeck - 0.015 * S, -L.rSocketBot * 1.02],
        [0, L.yNeck + 0.095 * S, -L.rSocketTop * 1.04],
        [0, L.yBladeBase + L.bladeLen * 0.12, 0.033 * S],
        [0, L.yBladeBase + L.bladeLen * 0.12, -0.024 * S],
        [0, L.yBladeBase + L.bladeLen * 0.28, 0.036 * S],
        [0, L.yBladeBase + L.bladeLen * 0.28, -0.021 * S]
    ];
    for (const [idx, p] of rivetCoords.entries()) {
        const riv = makeMesh(`shovel_rivet_${idx}`, rivGeo, matBrass);
        riv.position.set(p[0], p[1], p[2]);
        animGroup.add(riv);
    }
    rivGeo.dispose();

    // 9. Selectable Handle Structure (d_grip | t_bar | straight_knob)
    let tasselAnchor = [-L.rShaft * 1.32, L.yButt + 0.02 * S, 0];
    if (handleStyle === 'd_grip') {
        const bolsterGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, L.yButt - 0.036 * S],
            [L.rShaft * 1.42, L.yButt - 0.036 * S],
            [L.rShaft * 1.50, L.yButt - 0.010 * S],
            [L.rShaft * 1.26, L.yButt + 0.032 * S],
            [0, L.yButt + 0.032 * S]
        ], 14), 0.12);
        animGroup.add(markNamedPart(makeMesh('shovel_dgrip_bolster', bolsterGeo, matSocket)));
        bolsterGeo.dispose();

        const halfW = L.dGripW * 0.5;
        const barY = L.yButt - L.dGripH;
        for (const sx of [-1, 1]) {
            const side = sx > 0 ? 'l' : 'r';
            const armGeo = makeTaperedTube([
                [sx * 0.012 * S, L.yButt - 0.015 * S, 0],
                [sx * halfW * 0.78, L.yButt - L.dGripH * 0.28, 0],
                [sx * halfW, L.yButt - L.dGripH * 0.68, 0],
                [sx * halfW, barY - 0.008 * S, 0]
            ], [0.015 * S, 0.014 * S, 0.013 * S, 0.015 * S], 12, 10);
            animGroup.add(makeMesh(`shovel_dgrip_arm_${side}`, armGeo, matSocket));
            armGeo.dispose();

            const capGeo = makeRoundedBox(0.024 * S, 0.044 * S, 0.044 * S, 0.008 * S, 2, 2.4);
            const cap = makeMesh(`shovel_dgrip_cap_${side}`, capGeo, matBrass);
            cap.position.set(sx * (halfW + 0.004 * S), barY, 0);
            animGroup.add(cap);
            capGeo.dispose();
        }

        const crossGeo = makeLatheProfile([
            [0, -halfW], [L.rGripBar * 0.90, -halfW],
            [L.rGripBar * 1.12, -halfW * 0.45], [L.rGripBar * 1.18, 0],
            [L.rGripBar * 1.12, halfW * 0.45], [L.rGripBar * 0.90, halfW], [0, halfW]
        ], 14);
        const crossBar = markNamedPart(makeMesh('shovel_dgrip_handle', crossGeo, matWood));
        crossBar.position.set(0, barY, 0);
        crossBar.rotation.z = Math.PI * 0.5;
        animGroup.add(crossBar);
        crossGeo.dispose();

        tasselAnchor = [-halfW - 0.012 * S, barY, 0];
    } else if (handleStyle === 't_bar') {
        const teeY = L.yButt - 0.055 * S;
        const teeCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.072 * S, 0.058 * S, 0.012 * S, 2, 2.4));
        const teeCollar = markNamedPart(makeMesh('shovel_tbar_collar', teeCollarGeo, matSocket));
        teeCollar.position.set(0, teeY + 0.016 * S, 0);
        animGroup.add(teeCollar);
        teeCollarGeo.dispose();

        const halfT = L.dGripW * 0.62;
        const barGeo = makeLatheProfile([
            [0, -halfT], [L.rGripBar * 0.95, -halfT],
            [L.rGripBar * 1.18, -halfT * 0.50], [L.rGripBar * 1.06, 0],
            [L.rGripBar * 1.18, halfT * 0.50], [L.rGripBar * 0.95, halfT], [0, halfT]
        ], 14);
        const tBar = markNamedPart(makeMesh('shovel_tbar_handle', barGeo, matWood));
        tBar.position.set(0, teeY, 0);
        tBar.rotation.z = Math.PI * 0.5;
        animGroup.add(tBar);
        barGeo.dispose();

        for (const sx of [-1, 1]) {
            const side = sx > 0 ? 'l' : 'r';
            const endGeo = makeRoundedBox(0.022 * S, 0.042 * S, 0.042 * S, 0.008 * S, 2, 2.4);
            const endCap = makeMesh(`shovel_tbar_cap_${side}`, endGeo, matBrass);
            endCap.position.set(sx * (halfT + 0.004 * S), teeY, 0);
            animGroup.add(endCap);
            endGeo.dispose();

            makeStrutBetween(
                `shovel_tbar_gusset_${side}`,
                [sx * 0.014 * S, L.yButt + 0.035 * S, 0],
                [sx * (halfT * 0.62), teeY + 0.010 * S, 0],
                [0.009 * S, 0.009 * S], matSocket, { embed: 0.012 * S, parent: animGroup }
            );
        }
        tasselAnchor = [-halfT - 0.010 * S, teeY, 0];
    } else {
        const pommelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, L.yButt - 0.088 * S],
            [L.rShaft * 0.92, L.yButt - 0.082 * S],
            [L.rShaft * 1.56, L.yButt - 0.052 * S],
            [L.rShaft * 1.48, L.yButt - 0.018 * S],
            [L.rShaft * 1.10, L.yButt + 0.016 * S],
            [0, L.yButt + 0.016 * S]
        ], 16), 0.10);
        animGroup.add(markNamedPart(makeMesh('shovel_pommel_knob', pommelGeo, matWood)));
        pommelGeo.dispose();

        const capGeo = makeLatheProfile([
            [0, L.yButt - 0.098 * S],
            [L.rShaft * 0.85, L.yButt - 0.095 * S],
            [L.rShaft * 1.16, L.yButt - 0.074 * S],
            [0, L.yButt - 0.070 * S]
        ], 14);
        animGroup.add(makeMesh('shovel_pommel_cap', capGeo, matBrass));
        capGeo.dispose();

        tasselAnchor = [0, L.yButt - 0.098 * S, 0];
    }

    // 10. Hanging Brass Ring & Skinned Leather Wrist Strap (<= 0.15m hang)
    const eyeRingGeo = new THREE.TorusGeometry(0.016 * S, 0.0045 * S, 6, 12);
    const eyeRing = makeMesh('shovel_hang_ring', eyeRingGeo, matBrass);
    eyeRing.position.set(tasselAnchor[0], tasselAnchor[1] - 0.008 * S, tasselAnchor[2]);
    animGroup.add(eyeRing);
    eyeRingGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [tasselAnchor[0], tasselAnchor[1] - 0.016 * S, tasselAnchor[2]], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
    }));
    const wristStrap = makeSkinnedTube('shovel_wrist_strap', [
        [0, 0, 0],
        [-0.012 * S, -0.068 * S, -0.008 * S],
        [-0.006 * S, -0.138 * S, -0.014 * S]
    ], [0.011 * S, 0.016 * S, 0.008 * S], matLeather, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.28
    });
    for (const b of wristStrap.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    // 11. Sockets & Analytical Physics Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.26 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.yBladeTip, 0.038 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_farm_shovel', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}