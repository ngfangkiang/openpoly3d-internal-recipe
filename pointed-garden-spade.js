// Asset: pointed_garden_spade | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center
// Sculpted pointed digging spade with forged ferrule, rolled foot treads, ash shaft, and configurable handle.

export const meta = {
    id: 'pointed_garden_spade',
    name: 'Pointed Garden Spade',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'equippable_tool', 'two_handed_optional'],
    sceneTags: ['tool', 'spade', 'shovel', 'garden', 'farm', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'heritage_ash', options: ['heritage_ash', 'forge_iron', 'botanical_brass'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 0.68, min: 0.52, max: 0.86, step: 0.06 },
        bladeWidth: { type: 'number', group: 'proportion', default: 0.24, min: 0.19, max: 0.30, step: 0.02 },
        handleStyle: { type: 'select', group: 'structure', default: 'd_grip', options: ['d_grip', 't_handle', 'straight_pommel'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Heritage Ash Spade', values: { finish: 'heritage_ash', accentColor: '', shaftLength: 0.68, bladeWidth: 0.24, handleStyle: 'd_grip', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Trench Spade', values: { finish: 'forge_iron', accentColor: '', shaftLength: 0.52, bladeWidth: 0.19, handleStyle: 'straight_pommel', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Master Estate Spade', values: { finish: 'botanical_brass', accentColor: '', shaftLength: 0.86, bladeWidth: 0.30, handleStyle: 'd_grip', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Twilight Lantern Spade', values: { finish: 'botanical_brass', accentColor: '#FF9E2C', shaftLength: 0.72, bladeWidth: 0.24, handleStyle: 'd_grip', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'T-Handle Border Spade', values: { finish: 'forge_iron', accentColor: '#3B8C5A', shaftLength: 0.64, bladeWidth: 0.28, handleStyle: 't_handle', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['hand_garden_trowel', 'brass_watering_can', 'wooden_garden_wheelbarrow', 'forged_garden_rake'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeBeveledExtrude, makeLatheProfile,
        makeRoundedBox, makeTaperedTube, makeFaceted, makeSkinnedTube,
        wrapRibbonOnSurface, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['heritage_ash', 'forge_iron', 'botanical_brass'], 'heritage_ash');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 0.52, 0.86, 0.68);
    const bladeWidth = clamp(options.bladeWidth, 0.19, 0.30, 0.24);
    const handleStyle = pick(options.handleStyle, ['d_grip', 't_handle', 'straight_pommel'], 'd_grip');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ finish, accentColor, shaftLength, bladeWidth, handleStyle, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags,
        rarity: finish === 'botanical_brass' ? 'epic' : 'uncommon'
    });

    const PALETTES = {
        heritage_ash: { blade: '#B8C4D0', edge: '#DCE4EC', iron: '#3A414A', hardware: '#D4A24C', wood: '#9C6B3F', leather: '#5A3A22', glow: '#FF9E2C' },
        forge_iron: { blade: '#8E99A8', edge: '#C4D0DC', iron: '#2C313A', hardware: '#A8B2BE', wood: '#6E4726', leather: '#3F2A1D', glow: '#3B8C5A' },
        botanical_brass: { blade: '#C2CDD8', edge: '#E4ECF4', iron: '#2F463B', hardware: '#DFB054', wood: '#8B5A32', leather: '#4D321E', glow: '#F2A93B' }
    };
    const pal = PALETTES[finish] || PALETTES.heritage_ash;
    const glowHex = resolveHex(accentColor, pal.glow);

    const shaftLenS = shaftLength * S;
    const shaftBelowGrip = shaftLenS * 0.44;
    const shaftAboveGrip = shaftLenS * 0.56;
    const ferruleLen = 0.135 * S;
    const bladeLen = (0.31 + (bladeWidth - 0.24) * 0.55) * S;
    const dGripDrop = handleStyle === 'd_grip' ? 0.135 * S : (handleStyle === 't_handle' ? 0.042 * S : 0.048 * S);

    const L = strictLayout({
        S,
        shaftLen: shaftLenS,
        shaftBotY: -shaftBelowGrip,
        shaftTopY: shaftAboveGrip,
        rShaft: 0.020 * S,
        rGrip: 0.024 * S,
        gripHalfLen: 0.095 * S,
        ferruleBotY: shaftAboveGrip - 0.032 * S,
        ferruleLen,
        ferruleCenterY: shaftAboveGrip + ferruleLen * 0.34,
        rFerrule: 0.027 * S,
        bladeBaseY: shaftAboveGrip + ferruleLen * 0.72,
        bladeLen,
        bladeW: bladeWidth * S,
        bladeThickX: 0.022 * S,
        bladeTipY: shaftAboveGrip + ferruleLen * 0.72 + bladeLen,
        stepThickX: 0.046 * S,
        stepH: 0.028 * S,
        dGripHalfW: 0.072 * S,
        tHandleHalfW: 0.088 * S,
        rHandleBar: 0.019 * S,
        handleBarY: -shaftBelowGrip - dGripDrop,
        offhandY: handleStyle === 'straight_pommel' ? -shaftBelowGrip + 0.075 * S : -shaftBelowGrip - dGripDrop,
        rRivet: 0.0068 * S,
        rGem: 0.015 * S
    });

    const matBlade = makeMat('mat_spade_blade', 'metal_hardware', {
        color: pal.blade, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, weathering: roleProfile.weatheringPreset
    });
    const matEdge = makeMat('mat_spade_edge', 'metal_hardware', {
        color: pal.edge, roughness: 0.18, metalness: 0.58, hdrMetalness: 0.92
    });
    const matIron = makeMat('mat_spade_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.80
    });
    const matHardware = makeMat('mat_spade_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86
    });
    const matWood = makeMat('mat_spade_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood'
    });
    const matLeather = makeMat('mat_spade_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.76, metalness: 0.04, microKind: 'leather'
    });
    const matGem = makeMat('mat_spade_medallion', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.heritage_ash;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_spade_blade) matByName.mat_spade_blade.color.set(p.blade);
        if (matByName.mat_spade_edge) matByName.mat_spade_edge.color.set(p.edge);
        if (matByName.mat_spade_iron) matByName.mat_spade_iron.color.set(p.iron);
        if (matByName.mat_spade_hardware) matByName.mat_spade_hardware.color.set(p.hardware);
        if (matByName.mat_spade_wood) matByName.mat_spade_wood.color.set(p.wood);
        if (matByName.mat_spade_leather) matByName.mat_spade_leather.color.set(p.leather);
        if (matByName.mat_spade_medallion) {
            matByName.mat_spade_medallion.color.set(g);
            setDayEmissive(matByName.mat_spade_medallion, g, 0.25);
            setNightEmissive(matByName.mat_spade_medallion, g, 1.45);
        }
    });

    // 1. Ergonomic Ash Wood Shaft & Spiral Leather Grip (Grip Center at [0, 0, 0])
    const shaftGeo = makeLatheProfile([
        [0, L.shaftBotY - 0.008 * S],
        [L.rShaft * 0.94, L.shaftBotY - 0.008 * S],
        [L.rShaft * 0.98, L.shaftBotY + 0.04 * S],
        [L.rShaft * 0.96, -L.gripHalfLen - 0.025 * S],
        [L.rGrip * 0.98, -L.gripHalfLen * 0.55],
        [L.rGrip, 0],
        [L.rGrip * 0.98, L.gripHalfLen * 0.55],
        [L.rShaft * 0.96, L.gripHalfLen + 0.025 * S],
        [L.rShaft * 1.05, L.ferruleBotY + 0.01 * S],
        [L.rShaft * 0.92, L.shaftTopY + 0.045 * S],
        [0, L.shaftTopY + 0.045 * S]
    ], 16);
    const shaftMesh = markNamedPart(makeMesh('spade_shaft', shaftGeo, matWood));
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    const gripWrapGeo = wrapRibbonOnSurface(
        (y) => {
            const norm = clamp(Math.abs(y) / L.gripHalfLen, 0, 1, 0);
            return L.rGrip * (1.0 - norm * 0.04);
        },
        -L.gripHalfLen, L.gripHalfLen,
        { turns: 6.5, samples: 44, thickness: 0.006 * S, width: 0.022 * S, embed: 0.0015 * S, profile: 'strap' }
    );
    const gripWrapMesh = markNamedPart(makeMesh('spade_grip_wrap', gripWrapGeo, matLeather));
    animGroup.add(gripWrapMesh);
    gripWrapGeo.dispose();

    const gripCollarGeo = makeLatheProfile([
        [0, -0.012 * S], [L.rGrip * 1.04, -0.012 * S], [L.rGrip * 1.18, -0.006 * S],
        [L.rGrip * 1.18, 0.006 * S], [L.rGrip * 1.04, 0.012 * S], [0, 0.012 * S]
    ], 14);
    for (const [idx, sy] of [-1, 1].entries()) {
        const collar = makeMesh(`grip_collar_${idx === 0 ? 'bot' : 'top'}`, gripCollarGeo, matHardware);
        collar.position.set(0, sy * (L.gripHalfLen + 0.008 * S), 0);
        animGroup.add(collar);
    }
    gripCollarGeo.dispose();

    // 2. Forged Steel Socket Ferrule, Langet Straps, Rivets & Focal Medallion
    const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rShaft * 1.12, 0],
        [L.rFerrule * 0.96, L.ferruleLen * 0.16],
        [L.rFerrule * 1.02, L.ferruleLen * 0.50],
        [L.rFerrule * 1.14, L.ferruleLen * 0.82],
        [L.rFerrule * 1.24, L.ferruleLen],
        [0, L.ferruleLen]
    ], 16), 0.12);
    const ferruleMesh = markNamedPart(makeMesh('spade_ferrule', ferruleGeo, matIron));
    ferruleMesh.position.set(0, L.ferruleBotY, 0);
    animGroup.add(ferruleMesh);
    ferruleGeo.dispose();

    const fBandGeo = makeLatheProfile([
        [0, -0.010 * S], [L.rFerrule * 1.08, -0.010 * S], [L.rFerrule * 1.20, -0.004 * S],
        [L.rFerrule * 1.20, 0.004 * S], [L.rFerrule * 1.08, 0.010 * S], [0, 0.010 * S]
    ], 14);
    const fBandBot = makeMesh('ferrule_band_bot', fBandGeo, matHardware);
    fBandBot.position.set(0, L.ferruleBotY + 0.014 * S, 0);
    animGroup.add(fBandBot);
    const fBandTop = makeMesh('ferrule_band_top', fBandGeo, matHardware);
    fBandTop.position.set(0, L.ferruleBotY + L.ferruleLen * 0.66, 0);
    animGroup.add(fBandTop);
    fBandGeo.dispose();

    const langetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.088 * S, 0.022 * S, 0.0035 * S, 2, 2.5));
    for (const [idx, sz] of [-1, 1].entries()) {
        const strap = makeMesh(`ferrule_langet_${idx === 0 ? 'b' : 'f'}`, langetGeo, matIron);
        strap.position.set(0, L.ferruleBotY - 0.032 * S, sz * (L.rShaft + 0.002 * S));
        animGroup.add(strap);
    }
    langetGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const [iz, sz] of [-1, 1].entries()) {
        for (const [iy, yOff] of [L.ferruleBotY - 0.052 * S, L.ferruleBotY - 0.016 * S].entries()) {
            const riv = makeMesh(`ferrule_rivet_${iz}_${iy}`, rivetGeo, matHardware);
            riv.position.set(0, yOff, sz * (L.rShaft + 0.007 * S));
            animGroup.add(riv);
        }
    }

    const bezelGeo = makeLatheProfile([
        [0, -0.006 * S], [L.rGem * 1.38, -0.006 * S], [L.rGem * 1.44, 0.003 * S],
        [L.rGem * 1.15, 0.009 * S], [0, 0.009 * S]
    ], 12);
    const bezelFront = makeMesh('ferrule_medallion_bezel', bezelGeo, matHardware);
    bezelFront.position.set(L.rFerrule + 0.004 * S, L.ferruleCenterY, 0);
    bezelFront.rotation.z = -Math.PI * 0.5;
    animGroup.add(bezelFront);
    const bezelBack = makeMesh('ferrule_medallion_back', bezelGeo, matHardware);
    bezelBack.position.set(-(L.rFerrule + 0.004 * S), L.ferruleCenterY, 0);
    bezelBack.rotation.z = Math.PI * 0.5;
    animGroup.add(bezelBack);
    bezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [L.rFerrule + 0.011 * S, L.ferruleCenterY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['x'],
        idleMotion: { spinRpm: 12, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
    gemGeo.scale(0.55, 1.0, 1.0);
    corePivot.add(makeMesh('spade_core_medallion', gemGeo, matGem, false));
    gemGeo.dispose();

    // 3. Sculpted Pointed Spade Blade, Sharpened Tip Bevel, Reinforcing Frog & Rolled Foot Treads
    const bw = L.bladeW * 0.5;
    const bl = L.bladeLen;
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-bw, 0],
        [-bw * 0.96, bl * 0.42],
        [-bw * 0.72, bl * 0.72],
        [-bw * 0.34, bl * 0.91],
        [0, bl],
        [bw * 0.34, bl * 0.91],
        [bw * 0.72, bl * 0.72],
        [bw * 0.96, bl * 0.42],
        [bw, 0]
    ], L.bladeThickX, 0.0065 * S, { axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2 }), 0.16);
    const bladeMesh = markNamedPart(makeMesh('spade_blade_body', bladeGeo, matBlade));
    bladeMesh.position.set(0, L.bladeBaseY, 0);
    animGroup.add(bladeMesh);
    bladeGeo.dispose();

    const tipBevelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-bw * 0.84, bl * 0.54],
        [-bw * 0.64, bl * 0.78],
        [-bw * 0.28, bl * 0.94],
        [0, bl + 0.012 * S],
        [bw * 0.28, bl * 0.94],
        [bw * 0.64, bl * 0.78],
        [bw * 0.84, bl * 0.54],
        [bw * 0.58, bl * 0.68],
        [0, bl * 0.84],
        [-bw * 0.58, bl * 0.68]
    ], L.bladeThickX * 0.56, 0.004 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.18);
    const tipBevelMesh = markNamedPart(makeMesh('spade_tip_bevel', tipBevelGeo, matEdge));
    tipBevelMesh.position.set(0, L.bladeBaseY, 0);
    animGroup.add(tipBevelMesh);
    tipBevelGeo.dispose();

    const frogGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, bl * 0.44, L.bladeW * 0.42, 0.005 * S, 2, 2.5, 0.78));
    const frogFront = markNamedPart(makeMesh('spade_frog_front', frogGeo, matIron));
    frogFront.position.set(L.bladeThickX * 0.5 + 0.003 * S, L.bladeBaseY + bl * 0.24, 0);
    animGroup.add(frogFront);
    const frogBack = markNamedPart(makeMesh('spade_frog_back', frogGeo, matIron));
    frogBack.position.set(-(L.bladeThickX * 0.5 + 0.003 * S), L.bladeBaseY + bl * 0.24, 0);
    animGroup.add(frogBack);
    frogGeo.dispose();

    const spineGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.018 * S, 0], [-0.010 * S, bl * 0.58], [0, bl * 0.76], [0.010 * S, bl * 0.58], [0.018 * S, 0]
    ], L.bladeThickX + 0.016 * S, 0.0045 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.14);
    const spineMesh = markNamedPart(makeMesh('spade_center_spine', spineGeo, matBlade));
    spineMesh.position.set(0, L.bladeBaseY + 0.012 * S, 0);
    animGroup.add(spineMesh);
    spineGeo.dispose();

    const stepW = bw - L.rFerrule * 0.85;
    const stepGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stepThickX, L.stepH, stepW, 0.008 * S, 2, 2.4));
    const ribGeo = makeRoundedBox(L.stepThickX * 0.78, 0.009 * S, 0.011 * S, 0.0025 * S, 2, 2.5);
    for (const [iz, sz] of [-1, 1].entries()) {
        const zCenter = sz * (L.rFerrule * 0.85 + stepW * 0.5);
        const tread = markNamedPart(makeMesh(`spade_foot_tread_${iz === 0 ? 'b' : 'f'}`, stepGeo, matIron));
        tread.position.set(0, L.bladeBaseY + L.stepH * 0.35, zCenter);
        animGroup.add(tread);
        for (const [ir, frac] of [-0.28, 0.28].entries()) {
            const rib = makeMesh(`tread_grip_rib_${iz}_${ir}`, ribGeo, matHardware);
            rib.position.set(0, L.bladeBaseY - L.stepH * 0.14, zCenter + frac * stepW);
            animGroup.add(rib);
        }
    }
    stepGeo.dispose();
    ribGeo.dispose();

    // 4. Artisan Foundry Crest Decal on Outer Blade Frog
    const crestMat = makeCanvasDecal('mat_spade_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.iron;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.hardware;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = pal.hardware;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.16);
        ctx2d.lineTo(w * 0.74, h * 0.44);
        ctx2d.lineTo(w * 0.5, h * 0.66);
        ctx2d.lineTo(w * 0.26, h * 0.44);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = pal.iron;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.43, w * 0.09, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = pal.hardware;
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('FORGE 24', w * 0.5, h * 0.81, w - 48);
    }, { width: 256, height: 256, roughness: 0.30, metalness: 0.32 });
    mountSurfaceDecal('spade_foundry_crest', frogFront, crestMat, [0.068 * S, 0.076 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 5. Configurable Handle Assembly (D-Grip | T-Handle | Straight Pommel + Lanyard)
    if (handleStyle === 'd_grip') {
        const yokeCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.024 * S], [L.rShaft * 1.18, -0.024 * S], [L.rShaft * 1.24, 0.012 * S],
            [L.rShaft * 1.12, 0.044 * S], [0, 0.044 * S]
        ], 14), 0.12);
        const yokeCollar = markNamedPart(makeMesh('d_grip_yoke_collar', yokeCollarGeo, matIron));
        yokeCollar.position.set(0, L.shaftBotY, 0);
        animGroup.add(yokeCollar);
        yokeCollarGeo.dispose();

        for (const [iz, sz] of [-1, 1].entries()) {
            const armGeo = bakeConvexEdgeHighlight(makeTaperedTube([
                [0, L.shaftBotY - 0.008 * S, sz * 0.014 * S],
                [0, L.shaftBotY - 0.042 * S, sz * (L.dGripHalfW * 0.72)],
                [0, L.shaftBotY - 0.088 * S, sz * L.dGripHalfW],
                [0, L.handleBarY, sz * L.dGripHalfW]
            ], [0.014 * S, 0.013 * S, 0.013 * S, 0.015 * S], 14, 8, {
                profile: 'strap', aspect: 0.52, normalHint: [1, 0, 0]
            }), 0.12);
            animGroup.add(markNamedPart(makeMesh(`d_grip_arm_${iz === 0 ? 'b' : 'f'}`, armGeo, matIron)));
            armGeo.dispose();

            const capGeo = makeLatheProfile([
                [0, -0.010 * S], [L.rHandleBar * 1.12, -0.010 * S],
                [L.rHandleBar * 1.18, 0.004 * S], [L.rHandleBar * 0.72, 0.014 * S], [0, 0.016 * S]
            ], 12);
            const cap = makeMesh(`d_grip_cap_${iz === 0 ? 'b' : 'f'}`, capGeo, matHardware);
            cap.position.set(0, L.handleBarY, sz * (L.dGripHalfW + 0.006 * S));
            cap.rotation.x = sz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
            animGroup.add(cap);
            capGeo.dispose();

            const yRiv = makeMesh(`yoke_rivet_${iz}`, rivetGeo, matHardware);
            yRiv.position.set(0, L.shaftBotY + 0.016 * S, sz * (L.rShaft * 1.22));
            animGroup.add(yRiv);
        }

        const barHalf = L.dGripHalfW + 0.004 * S;
        const barGeo = makeLatheProfile([
            [0, -barHalf], [L.rHandleBar * 0.88, -barHalf], [L.rHandleBar * 1.05, -barHalf * 0.45],
            [L.rHandleBar * 1.12, 0], [L.rHandleBar * 1.05, barHalf * 0.45],
            [L.rHandleBar * 0.88, barHalf], [0, barHalf]
        ], 14);
        const barMesh = markNamedPart(makeMesh('d_grip_crossbar', barGeo, matWood));
        barMesh.position.set(0, L.handleBarY, 0);
        barMesh.rotation.x = Math.PI * 0.5;
        animGroup.add(barMesh);
        barGeo.dispose();

        const barWrapGeo = makeLatheProfile([
            [0, -barHalf * 0.56], [L.rHandleBar * 1.16, -barHalf * 0.56],
            [L.rHandleBar * 1.20, 0], [L.rHandleBar * 1.16, barHalf * 0.56], [0, barHalf * 0.56]
        ], 14);
        const barWrap = makeMesh('d_grip_leather_sleeve', barWrapGeo, matLeather);
        barWrap.position.set(0, L.handleBarY, 0);
        barWrap.rotation.x = Math.PI * 0.5;
        animGroup.add(barWrap);
        barWrapGeo.dispose();
    } else if (handleStyle === 't_handle') {
        const teeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.068 * S, 0.064 * S, 0.012 * S, 2, 2.4));
        const teeMesh = markNamedPart(makeMesh('t_handle_tee', teeGeo, matIron));
        teeMesh.position.set(0, L.handleBarY + 0.016 * S, 0);
        animGroup.add(teeMesh);
        teeGeo.dispose();

        const tHalf = L.tHandleHalfW;
        const tBarGeo = makeLatheProfile([
            [0, -tHalf], [L.rHandleBar * 1.15, -tHalf], [L.rHandleBar * 1.04, -tHalf * 0.55],
            [L.rHandleBar * 1.16, 0], [L.rHandleBar * 1.04, tHalf * 0.55],
            [L.rHandleBar * 1.15, tHalf], [0, tHalf]
        ], 14);
        const tBar = markNamedPart(makeMesh('t_handle_crossbar', tBarGeo, matWood));
        tBar.position.set(0, L.handleBarY, 0);
        tBar.rotation.x = Math.PI * 0.5;
        animGroup.add(tBar);
        tBarGeo.dispose();

        const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.036 * S, 0.044 * S, 0.006 * S, 2, 2.5));
        for (const [iz, sz] of [-1, 1].entries()) {
            const cap = makeMesh(`t_handle_cap_${iz === 0 ? 'b' : 'f'}`, makeLatheProfile([
                [0, -0.008 * S], [L.rHandleBar * 1.22, -0.008 * S], [L.rHandleBar * 1.24, 0.006 * S], [0, 0.014 * S]
            ], 12), matHardware);
            cap.position.set(0, L.handleBarY, sz * (tHalf + 0.004 * S));
            cap.rotation.x = sz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
            animGroup.add(cap);

            const gus = makeMesh(`t_handle_gusset_${iz === 0 ? 'b' : 'f'}`, gussetGeo, matHardware);
            gus.position.set(0, L.handleBarY + 0.034 * S, sz * 0.032 * S);
            animGroup.add(gus);
        }
        gussetGeo.dispose();
    } else {
        const pommelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.048 * S], [L.rShaft * 0.85, -0.046 * S], [L.rShaft * 1.48, -0.026 * S],
            [L.rShaft * 1.42, 0.002 * S], [L.rShaft * 1.12, 0.028 * S], [0, 0.028 * S]
        ], 16), 0.14);
        const pommel = markNamedPart(makeMesh('spade_pommel_knob', pommelGeo, matHardware));
        pommel.position.set(0, L.shaftBotY, 0);
        animGroup.add(pommel);
        pommelGeo.dispose();

        const ringGeo = new THREE.TorusGeometry(0.018 * S, 0.005 * S, 6, 12);
        const hangRing = makeMesh('spade_hang_ring', ringGeo, matIron);
        hangRing.position.set(0, L.shaftBotY - 0.056 * S, 0);
        animGroup.add(hangRing);
        ringGeo.dispose();

        const lanyardPivot = markNamedPart(makeBonePivot('lanyard_pivot', animGroup, [0, L.shaftBotY - 0.062 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const lanyard = makeSkinnedTube('spade_wrist_lanyard', [
            [0, 0, 0], [0.008 * S, -0.062 * S, -0.008 * S], [0.012 * S, -0.128 * S, -0.012 * S]
        ], [0.011 * S, 0.015 * S, 0.007 * S], matLeather, {
            boneCount: 3, bonePrefix: 'lanyard', parent: lanyardPivot, profile: 'ribbon', aspect: 0.28
        });
        for (const b of lanyard.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }
    rivetGeo.dispose();

    // 6. Standard Hardware Sockets & Physics Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, L.offhandY, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.bladeTipY + 0.012 * S, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_spade_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}