// Asset: farm_long_shovel | Pack: farm | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center
// Chunky vinyl_chibi forged-iron farm shovel with ergonomic ash shaft, selectable grip end & field kit

export const meta = {
    id: 'farm_long_shovel',
    name: 'Farm Long Shovel',
    pack: 'farm',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.78, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_tool', 'two_handed', 'digging_implement'],
    sceneTags: ['farm', 'shovel', 'spade', 'tool', 'agriculture', 'wood', 'iron', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'classic_ash', options: ['classic_ash', 'weathered_barn', 'gilded_harvest'] },
        shaftLength: { type: 'number', group: 'proportion', default: 1.05, min: 0.85, max: 1.25, step: 0.05 },
        bladeWidth: { type: 'number', group: 'proportion', default: 0.26, min: 0.20, max: 0.34, step: 0.02 },
        handleStyle: { type: 'select', group: 'structure', default: 'd_grip', options: ['d_grip', 't_handle', 'plain_knob'] },
        hasFieldKit: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Ash Shovel', values: { finish: 'classic_ash', shaftLength: 1.05, bladeWidth: 0.26, handleStyle: 'd_grip', hasFieldKit: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Garden Spade', values: { finish: 'weathered_barn', shaftLength: 0.85, bladeWidth: 0.20, handleStyle: 'plain_knob', hasFieldKit: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand Harvest Spade', values: { finish: 'gilded_harvest', shaftLength: 1.25, bladeWidth: 0.34, handleStyle: 'd_grip', hasFieldKit: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Lantern-Charm Night Spade', values: { finish: 'gilded_harvest', shaftLength: 1.10, bladeWidth: 0.28, handleStyle: 't_handle', hasFieldKit: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide Trenching T-Spade', values: { finish: 'weathered_barn', shaftLength: 0.95, bladeWidth: 0.32, handleStyle: 't_handle', hasFieldKit: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['farm_wooden_wheelbarrow', 'farm_pitchfork_long', 'farm_watering_can', 'farm_scarecrow_post'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile,
        makeLatheProfile, makeLoftSurface, makeBeveledExtrude, makeRoundedBox,
        makeRecessedPanel, makeTaperedTube, makeSmoothBlob, makeFaceted, makeSkinnedTube,
        wrapRibbonOnSurface, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['classic_ash', 'weathered_barn', 'gilded_harvest'], 'classic_ash');
    const shaftLength = clamp(options.shaftLength, 0.85, 1.25, 1.05);
    const bladeWidth = clamp(options.bladeWidth, 0.20, 0.34, 0.26);
    const handleStyle = pick(options.handleStyle, ['d_grip', 't_handle', 'plain_knob'], 'd_grip');
    const hasFieldKit = options.hasFieldKit !== undefined ? Boolean(options.hasFieldKit) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ finish, shaftLength, bladeWidth, handleStyle, hasFieldKit, nightMode, scale: S });

    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: 'rare' });

    const PALETTES = {
        classic_ash: { wood: '#A87648', woodDark: '#784E2C', iron: '#46505C', steel: '#C2CDD8', brass: '#D4A24C', grip: '#5A3A22', twine: '#C8A878', soil: '#5C4332', sprout: '#56A846', glow: '#FF9E2C' },
        weathered_barn: { wood: '#84654A', woodDark: '#594230', iron: '#3A4048', steel: '#A8B4C0', brass: '#B68A48', grip: '#463022', twine: '#B09670', soil: '#4E392B', sprout: '#4B963E', glow: '#FFB84D' },
        gilded_harvest: { wood: '#B87E46', woodDark: '#7C4B24', iron: '#3D4654', steel: '#D8E2EC', brass: '#E2B252', grip: '#683B20', twine: '#D8B884', soil: '#634733', sprout: '#62B84E', glow: '#FFD166' }
    };
    const pal = PALETTES[finish] || PALETTES.classic_ash;

    const shaftLen = shaftLength * S;
    const shaftBotY = -shaftLen * 0.44;
    const shaftTopY = shaftLen * 0.56;
    const bladeLen = 0.38 * S;
    const bladeBaseY = shaftTopY + 0.085 * S;
    const bladeTipY = bladeBaseY + bladeLen;

    const L = strictLayout({
        S,
        shaftLen,
        shaftBotY,
        shaftTopY,
        offhandY: shaftBotY + shaftLen * 0.16,
        rShaft: 0.022 * S,
        rGrip: 0.026 * S,
        rCollar: 0.031 * S,
        rRivet: 0.0085 * S,
        collarBaseY: shaftTopY - 0.075 * S,
        collarTopY: bladeBaseY + 0.025 * S,
        bladeW: bladeWidth * S,
        bladeLen,
        bladeBaseY,
        bladeTipY,
        bladeThick: 0.016 * S,
        dishDepth: 0.036 * S
    });

    const matWood = makeMat('mat_shovel_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood', aoMode: 'warm' });
    const matWoodDark = makeMat('mat_shovel_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.76, metalness: 0.03, microKind: 'wood', aoMode: 'warm' });
    const matIron = makeMat('mat_shovel_iron', 'metal_hardware', { color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86, weathering: 'subtle' });
    const matSteel = makeMat('mat_shovel_steel', 'metal_hardware', { color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92 });
    const matBrass = makeMat('mat_shovel_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matGrip = makeMat('mat_shovel_grip', 'secondary_trim', { color: pal.grip, roughness: 0.76, metalness: 0.03, microKind: 'leather' });
    const matTwine = makeMat('mat_shovel_twine', 'cloth_accent', { color: pal.twine, roughness: 0.86, metalness: 0.02, microKind: 'woven_basket' });
    const matSoil = makeMat('mat_shovel_soil', 'stone_mineral', { color: pal.soil, roughness: 0.90, metalness: 0.02, microKind: 'stone' });
    const matSprout = makeMat('mat_shovel_sprout', 'organic_skin', { color: pal.sprout, roughness: 0.46, metalness: 0.02 });
    const matCharm = makeMat('mat_shovel_charm', 'emissive_core', {
        color: pal.glow, roughness: 0.12, metalness: 0.12,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.45 : 0.20,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.20,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.classic_ash;
        if (matByName.mat_shovel_wood) matByName.mat_shovel_wood.color.set(p.wood);
        if (matByName.mat_shovel_wood_dark) matByName.mat_shovel_wood_dark.color.set(p.woodDark);
        if (matByName.mat_shovel_iron) matByName.mat_shovel_iron.color.set(p.iron);
        if (matByName.mat_shovel_steel) matByName.mat_shovel_steel.color.set(p.steel);
        if (matByName.mat_shovel_brass) matByName.mat_shovel_brass.color.set(p.brass);
        if (matByName.mat_shovel_grip) matByName.mat_shovel_grip.color.set(p.grip);
        if (matByName.mat_shovel_twine) matByName.mat_shovel_twine.color.set(p.twine);
        if (matByName.mat_shovel_soil) matByName.mat_shovel_soil.color.set(p.soil);
        if (matByName.mat_shovel_sprout) matByName.mat_shovel_sprout.color.set(p.sprout);
        if (matByName.mat_shovel_charm) {
            matByName.mat_shovel_charm.color.set(p.glow);
            setDayEmissive(matByName.mat_shovel_charm, p.glow, 0.20);
            setNightEmissive(matByName.mat_shovel_charm, p.glow, 1.45);
        }
    });

    // 1. Primary Ergonomic Wooden Shaft (Watertight Lathe)
    const shaftPairs = [
        [0, L.shaftBotY - 0.015 * S],
        [L.rShaft * 0.96, L.shaftBotY - 0.015 * S],
        [L.rShaft * 1.06, L.shaftBotY + 0.06 * S],
        [L.rShaft * 0.98, L.offhandY - 0.08 * S],
        [L.rShaft * 1.05, L.offhandY],
        [L.rShaft * 0.96, L.offhandY + 0.09 * S],
        [L.rShaft * 1.02, -0.09 * S],
        [L.rGrip, 0],
        [L.rShaft * 1.02, 0.09 * S],
        [L.rShaft * 0.94, L.shaftTopY * 0.55],
        [L.rShaft * 1.06, L.collarBaseY],
        [L.rShaft * 1.12, L.shaftTopY + 0.02 * S],
        [0, L.shaftTopY + 0.02 * S]
    ];
    const shaftGeo = makeLatheProfile(shaftPairs, 16);
    const shaftMesh = markNamedPart(makeMesh('shovel_ash_shaft', shaftGeo, matWood));
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    // Primary & Offhand Spiral Leather Grips + Brass Ferrules
    const evalGripRadius = (y) => {
        const d = Math.abs(y);
        return L.rShaft * (1.02 + 0.14 * Math.max(0, 1 - d / (0.095 * S)));
    };
    const primaryWrapGeo = wrapRibbonOnSurface(evalGripRadius, -0.088 * S, 0.088 * S, {
        turns: 4.5, samples: 40, thickness: 0.0055 * S, width: 0.024 * S, embed: 0.0015 * S, profile: 'strap'
    });
    animGroup.add(markNamedPart(makeMesh('shovel_primary_grip_wrap', primaryWrapGeo, matGrip)));
    primaryWrapGeo.dispose();

    const offhandWrapGeo = wrapRibbonOnSurface(L.rShaft * 1.04, L.offhandY - 0.068 * S, L.offhandY + 0.068 * S, {
        turns: 3.5, samples: 32, thickness: 0.005 * S, width: 0.022 * S, embed: 0.0015 * S, profile: 'strap'
    });
    animGroup.add(markNamedPart(makeMesh('shovel_offhand_grip_wrap', offhandWrapGeo, matGrip)));
    offhandWrapGeo.dispose();

    const ferrulePairs = [
        [0, -0.012 * S], [L.rShaft * 1.18, -0.012 * S], [L.rShaft * 1.24, 0],
        [L.rShaft * 1.18, 0.012 * S], [0, 0.012 * S]
    ];
    const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile(ferrulePairs, 14), 0.12);
    for (const [tag, fy] of [['grip_top', 0.094 * S], ['grip_bot', -0.094 * S], ['offhand_top', L.offhandY + 0.074 * S], ['offhand_bot', L.offhandY - 0.074 * S]]) {
        const fMesh = makeMesh(`shovel_ferrule_${tag}`, ferruleGeo, matBrass);
        fMesh.position.set(0, fy, 0);
        animGroup.add(fMesh);
    }
    ferruleGeo.dispose();

    // 2. Selectable Handle End (-Y bottom)
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    const botCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.032 * S], [L.rShaft * 1.26, -0.032 * S], [L.rShaft * 1.32, 0],
        [L.rShaft * 1.18, 0.038 * S], [0, 0.038 * S]
    ], 14), 0.12);
    const botSocket = markNamedPart(makeMesh('shovel_handle_socket', botCapGeo, matIron));
    botSocket.position.set(0, L.shaftBotY, 0);
    animGroup.add(botSocket);
    botCapGeo.dispose();

    if (handleStyle === 'd_grip') {
        const halfDW = 0.068 * S;
        const dTopY = L.shaftBotY - 0.022 * S;
        const dBarY = L.shaftBotY - 0.145 * S;
        for (const sx of [-1, 1]) {
            const sideTag = sx > 0 ? 'l' : 'r';
            const armGeo = makeTaperedTube([
                [sx * 0.012 * S, dTopY + 0.012 * S, 0],
                [sx * halfDW * 0.86, dTopY - 0.024 * S, 0],
                [sx * halfDW, dTopY - 0.078 * S, 0],
                [sx * halfDW, dBarY, 0]
            ], [0.016 * S, 0.014 * S, 0.014 * S, 0.017 * S], 14, 10, { profile: 'round' });
            animGroup.add(markNamedPart(makeMesh(`shovel_dgrip_arm_${sideTag}`, armGeo, matIron)));
            armGeo.dispose();

            const capMesh = makeMesh(`shovel_dgrip_cap_${sideTag}`, rivetGeo, matBrass);
            capMesh.position.set(sx * (halfDW + 0.016 * S), dBarY, 0);
            capMesh.scale.set(0.85, 1.45, 1.45);
            animGroup.add(capMesh);
        }
        const dowelGeo = makeLatheProfile([
            [0, -halfDW - 0.008 * S], [0.018 * S, -halfDW - 0.008 * S],
            [0.024 * S, -halfDW * 0.45], [0.026 * S, 0],
            [0.024 * S, halfDW * 0.45], [0.018 * S, halfDW + 0.008 * S], [0, halfDW + 0.008 * S]
        ], 14);
        dowelGeo.rotateZ(-Math.PI * 0.5);
        const dowelMesh = markNamedPart(makeMesh('shovel_dgrip_dowel', dowelGeo, matWoodDark));
        dowelMesh.position.set(0, dBarY, 0);
        animGroup.add(dowelMesh);
        dowelGeo.dispose();
    } else if (handleStyle === 't_handle') {
        const tY = L.shaftBotY - 0.048 * S;
        const halfTW = 0.095 * S;
        const tCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.056 * S, 0.058 * S, 0.012 * S, 2, 2.4), 0.12);
        const tCollar = markNamedPart(makeMesh('shovel_thandle_collar', tCollarGeo, matIron));
        tCollar.position.set(0, tY + 0.012 * S, 0);
        animGroup.add(tCollar);
        tCollarGeo.dispose();

        const tBarGeo = makeLatheProfile([
            [0, -halfTW], [0.020 * S, -halfTW], [0.025 * S, -halfTW * 0.72],
            [0.022 * S, 0], [0.025 * S, halfTW * 0.72], [0.020 * S, halfTW], [0, halfTW]
        ], 14);
        tBarGeo.rotateZ(-Math.PI * 0.5);
        const tBar = markNamedPart(makeMesh('shovel_thandle_bar', tBarGeo, matWoodDark));
        tBar.position.set(0, tY, 0);
        animGroup.add(tBar);
        tBarGeo.dispose();

        const endCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.012 * S], [0.022 * S, -0.012 * S], [0.024 * S, 0.004 * S], [0, 0.014 * S]
        ], 12), 0.12);
        for (const sx of [-1, 1]) {
            const cap = makeMesh(`shovel_thandle_cap_${sx > 0 ? 'l' : 'r'}`, endCapGeo, matBrass);
            cap.position.set(sx * (halfTW + 0.004 * S), tY, 0);
            cap.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            animGroup.add(cap);
        }
        endCapGeo.dispose();
    } else {
        const knobGeo = makeLatheProfile([
            [0, -0.095 * S], [0.018 * S, -0.092 * S], [0.036 * S, -0.068 * S],
            [0.038 * S, -0.042 * S], [0.024 * S, -0.018 * S], [0, -0.012 * S]
        ], 16);
        const knob = markNamedPart(makeMesh('shovel_pommel_knob', knobGeo, matWoodDark));
        knob.position.set(0, L.shaftBotY, 0);
        animGroup.add(knob);
        knobGeo.dispose();

        const eyeGeo = new THREE.TorusGeometry(0.018 * S, 0.0055 * S, 6, 12);
        const eyeMesh = makeMesh('shovel_pommel_eyelet', eyeGeo, matBrass);
        eyeMesh.position.set(0, L.shaftBotY - 0.104 * S, 0);
        animGroup.add(eyeMesh);
        eyeGeo.dispose();
    }

    // 3. Forged Iron Socket Collar, Back Seam Strap, Rivets & Maker's Crest Decal
    const socketGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.collarBaseY],
        [L.rShaft * 1.18, L.collarBaseY],
        [L.rShaft * 1.28, L.collarBaseY + 0.022 * S],
        [L.rCollar * 0.96, L.shaftTopY - 0.015 * S],
        [L.rCollar * 1.12, L.shaftTopY + 0.035 * S],
        [L.rCollar * 1.22, L.collarTopY],
        [0, L.collarTopY]
    ], 16), 0.14);
    const socketMesh = markNamedPart(makeMesh('shovel_forged_socket', socketGeo, matIron));
    animGroup.add(socketMesh);
    socketGeo.dispose();

    const seamStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, L.collarTopY - L.collarBaseY - 0.016 * S, 0.018 * S, 0.005 * S, 2, 2.4), 0.12);
    const seamStrap = markNamedPart(makeMesh('shovel_socket_seam_strap', seamStrapGeo, matBrass));
    seamStrap.position.set(0, (L.collarBaseY + L.collarTopY) * 0.5, -L.rCollar * 0.95);
    animGroup.add(seamStrap);
    seamStrapGeo.dispose();

    for (const [idx, ry] of [L.collarBaseY + 0.035 * S, L.shaftTopY, L.shaftTopY + 0.052 * S].entries()) {
        for (const sz of [-1, 1]) {
            const riv = makeMesh(`shovel_socket_rivet_${idx}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
            riv.position.set(0, ry, sz * (L.rCollar * 1.04));
            animGroup.add(riv);
        }
    }

    // Front Collar Crest Plaque + 256px Harvest Emblem Decal
    const plaqueGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.064 * S, 0.068 * S, 0.024 * S, 0.008 * S, 0.006 * S, 0.004 * S, { upAxis: '+z' }), 0.12);
    const plaqueMesh = markNamedPart(makeMesh('shovel_crest_plaque', plaqueGeo, matIron));
    plaqueMesh.position.set(0, L.shaftTopY + 0.018 * S, L.rCollar * 0.88);
    animGroup.add(plaqueMesh);
    plaqueGeo.dispose();

    const crestMat = makeCanvasDecal('mat_shovel_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.woodDark;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = pal.brass;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.36, w * 0.18, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.twine;
        ctx2d.lineWidth = 8;
        for (const sx of [-1, 1]) {
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5, h * 0.82);
            ctx2d.quadraticCurveTo(w * (0.5 + sx * 0.22), h * 0.62, w * (0.5 + sx * 0.16), h * 0.42);
            ctx2d.stroke();
        }
    }, { width: 256, height: 256, roughness: 0.34, metalness: 0.25 });
    mountSurfaceDecal('shovel_crest_decal', plaqueMesh, crestMat, [0.046 * S, 0.050 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 4. Sculpted Dished Shovel Blade (Watertight Lofted Crescent) + Rolled Foot-Treads + Honed Edge + Dorsal Spine
    const makeBladeSlice = (halfW, dishD, thick) => {
        const pts = [];
        const segs = 6;
        for (let i = 0; i <= segs; i++) {
            const t = -1 + (2 * i) / segs;
            const zCurve = dishD * (t * t);
            pts.push([t * halfW, zCurve + thick * 0.5]);
        }
        for (let i = segs; i >= 0; i--) {
            const t = -1 + (2 * i) / segs;
            const zCurve = dishD * (t * t);
            pts.push([t * halfW, zCurve - thick * 0.5]);
        }
        return pts;
    };

    const hw = L.bladeW * 0.5;
    const bladePath = [
        [0, L.bladeBaseY, 0],
        [0, L.bladeBaseY + L.bladeLen * 0.14, -0.004 * S],
        [0, L.bladeBaseY + L.bladeLen * 0.48, -0.002 * S],
        [0, L.bladeBaseY + L.bladeLen * 0.78, 0.010 * S],
        [0, L.bladeBaseY + L.bladeLen * 0.94, 0.024 * S],
        [0, L.bladeTipY, 0.032 * S]
    ];
    const bladeStations = [
        { t: 0.00, profile: makeBladeSlice(hw * 0.96, L.dishDepth * 0.72, L.bladeThick * 1.15) },
        { t: 0.14, profile: makeBladeSlice(hw * 1.00, L.dishDepth * 1.00, L.bladeThick * 1.05) },
        { t: 0.48, profile: makeBladeSlice(hw * 0.94, L.dishDepth * 1.05, L.bladeThick * 0.95) },
        { t: 0.78, profile: makeBladeSlice(hw * 0.66, L.dishDepth * 0.75, L.bladeThick * 0.85) },
        { t: 0.94, profile: makeBladeSlice(hw * 0.28, L.dishDepth * 0.35, L.bladeThick * 0.72) },
        { t: 1.00, profile: makeBladeSlice(0.018 * S, 0.004 * S, 0.009 * S) }
    ];
    const bladeGeo = bakeConvexEdgeHighlight(makeLoftSurface(bladePath, bladeStations, {
        tubularSeg: 18, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
    }), 0.14);
    const bladeMesh = markNamedPart(makeMesh('shovel_scoop_blade', bladeGeo, matIron));
    animGroup.add(bladeMesh);
    bladeGeo.dispose();

    // Honed Bright Steel Digging Edge Rim along lower blade perimeter
    const edgePts = [
        [-hw * 0.92, L.bladeBaseY + L.bladeLen * 0.44, L.dishDepth * 0.98],
        [-hw * 0.82, L.bladeBaseY + L.bladeLen * 0.68, L.dishDepth * 0.82],
        [-hw * 0.48, L.bladeBaseY + L.bladeLen * 0.88, L.dishDepth * 0.56],
        [0, L.bladeTipY + 0.003 * S, 0.036 * S],
        [hw * 0.48, L.bladeBaseY + L.bladeLen * 0.88, L.dishDepth * 0.56],
        [hw * 0.82, L.bladeBaseY + L.bladeLen * 0.68, L.dishDepth * 0.82],
        [hw * 0.92, L.bladeBaseY + L.bladeLen * 0.44, L.dishDepth * 0.98]
    ];
    const edgeRimGeo = bakeConvexEdgeHighlight(makeTaperedTube(edgePts, [0.006 * S, 0.008 * S, 0.009 * S, 0.010 * S, 0.009 * S, 0.008 * S, 0.006 * S], 22, 8, { profile: 'round' }), 0.16);
    animGroup.add(markNamedPart(makeMesh('shovel_honed_steel_edge', edgeRimGeo, matSteel)));
    edgeRimGeo.dispose();

    // Rolled Boot Foot-Treads & Anti-Slip Ribs on Left/Right Shoulders
    const treadW = hw * 0.72;
    const treadGeo = bakeConvexEdgeHighlight(makeRoundedBox(treadW, 0.026 * S, 0.044 * S, 0.008 * S, 2, 2.4), 0.12);
    const ribGeo = makeRoundedBox(0.010 * S, 0.014 * S, 0.036 * S, 0.003 * S, 2, 2.2);
    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        const tx = sx * (L.rCollar + treadW * 0.44);
        const tread = markNamedPart(makeMesh(`shovel_foot_tread_${sideTag}`, treadGeo, matIron));
        tread.position.set(tx, L.bladeBaseY + 0.006 * S, 0.012 * S);
        tread.rotation.y = sx * -0.14;
        animGroup.add(tread);

        for (const [ri, rxOff] of [-0.024 * S, 0, 0.024 * S].entries()) {
            const rib = makeMesh(`shovel_tread_rib_${sideTag}_${ri}`, ribGeo, matSteel);
            rib.position.set(tx + rxOff, L.bladeBaseY - 0.006 * S, 0.012 * S);
            animGroup.add(rib);
        }
    }
    treadGeo.dispose();
    ribGeo.dispose();

    // Back-3/4 Dorsal Spine Frog & Gusset Ribs (-Z side)
    const spineGeo = bakeConvexEdgeHighlight(makeTaperedTube([
        [0, L.collarTopY - 0.015 * S, -0.012 * S],
        [0, L.bladeBaseY + L.bladeLen * 0.22, -0.014 * S],
        [0, L.bladeBaseY + L.bladeLen * 0.52, -0.008 * S],
        [0, L.bladeBaseY + L.bladeLen * 0.70, 0.002 * S]
    ], [0.028 * S, 0.022 * S, 0.014 * S, 0.006 * S], 12, 10, { profile: 'd_trim', normalHint: [0, 0, -1] }), 0.14);
    animGroup.add(markNamedPart(makeMesh('shovel_dorsal_spine', spineGeo, matIron)));
    spineGeo.dispose();

    const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0], [hw * 0.56, 0.010 * S], [hw * 0.36, 0.056 * S], [0, 0.072 * S]
    ], 0.014 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.12);
    for (const sx of [-1, 1]) {
        const gusset = makeMesh(`shovel_back_gusset_${sx > 0 ? 'l' : 'r'}`, gussetGeo, matSteel);
        gusset.position.set(sx * 0.012 * S, L.bladeBaseY + 0.014 * S, -0.010 * S);
        if (sx < 0) gusset.rotation.y = Math.PI;
        animGroup.add(gusset);
    }
    gussetGeo.dispose();

    // 5. Night-State Firefly Lantern Charm Core (core_pivot, <= 10% accent budget)
    const charmBracketGeo = makeRoundedBox(0.032 * S, 0.016 * S, 0.016 * S, 0.004 * S, 2, 2.3);
    const charmBracket = makeMesh('shovel_charm_bracket', charmBracketGeo, matBrass);
    charmBracket.position.set(L.rCollar + 0.012 * S, L.collarBaseY + 0.024 * S, 0);
    animGroup.add(charmBracket);
    charmBracketGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [L.rCollar + 0.028 * S, L.collarBaseY - 0.006 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const charmGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0)), 0.14);
    corePivot.add(makeMesh('shovel_firefly_charm', charmGeo, matCharm, false));
    charmGeo.dispose();

    const capRingGeo = new THREE.TorusGeometry(0.014 * S, 0.004 * S, 6, 12);
    const charmCap = makeMesh('shovel_charm_cap', capRingGeo, matBrass);
    charmCap.position.set(0, 0.018 * S, 0);
    charmCap.rotation.x = Math.PI * 0.5;
    corePivot.add(charmCap);
    capRingGeo.dispose();

    // 6. Optional Field Kit (hasFieldKit): Hemp Twine Lashing, Skinned Harvest Tag Tassel, Soil Clod & Sprout
    if (hasFieldKit) {
        const twineGeo = wrapRibbonOnSurface(L.rShaft * 1.12, L.collarBaseY - 0.068 * S, L.collarBaseY - 0.006 * S, {
            turns: 4.0, samples: 32, thickness: 0.0055 * S, width: 0.012 * S, embed: 0.001 * S, profile: 'round'
        });
        animGroup.add(markNamedPart(makeMesh('shovel_twine_lashing', twineGeo, matTwine)));
        twineGeo.dispose();

        const tagRingGeo = new THREE.TorusGeometry(0.014 * S, 0.0045 * S, 6, 12);
        const tagRing = makeMesh('shovel_tassel_ring', tagRingGeo, matBrass);
        tagRing.position.set(-L.rCollar * 1.06, L.collarBaseY - 0.014 * S, 0);
        animGroup.add(tagRing);
        tagRingGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [-L.rCollar * 1.08, L.collarBaseY - 0.022 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-40, 40], z: [-40, 40] }
        }));
        const tassel = makeSkinnedTube('shovel_farm_strap_tassel', [
            [0, 0, 0], [-0.012 * S, -0.062 * S, 0.008 * S], [-0.018 * S, -0.132 * S, 0.014 * S]
        ], [0.011 * S, 0.015 * S, 0.007 * S], matTwine, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.28
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }

        const bellGeo = makeLatheProfile([
            [0, -0.022 * S], [0.014 * S, -0.020 * S], [0.011 * S, -0.006 * S], [0.006 * S, 0], [0, 0]
        ], 10);
        const bellMesh = makeMesh('shovel_tassel_bell', bellGeo, matBrass);
        bellMesh.position.set(tassel.tipLocalPos[0], tassel.tipLocalPos[1], tassel.tipLocalPos[2]);
        tassel.tipBone.add(bellMesh);
        bellGeo.dispose();

        // Asymmetric Chunky Soil Clod + Tiny Clover Sprout nestled in the +Z blade scoop
        const soilGeo = makeSmoothBlob(0.036 * S, { wSeg: 12, hSeg: 10, amp: 0.24, freq: 2.8, scaleX: 1.35, scaleY: 0.95, scaleZ: 0.65, seed: 41 });
        const soilMesh = markNamedPart(makeMesh('shovel_scoop_soil_clod', soilGeo, matSoil));
        soilMesh.position.set(hw * 0.26, L.bladeBaseY + L.bladeLen * 0.42, 0.022 * S);
        soilMesh.rotation.set(0.18, -0.22, 0.14);
        animGroup.add(soilMesh);
        soilGeo.dispose();

        const stemGeo = makeTaperedTube([
            [0, 0, 0], [0.006 * S, 0.012 * S, 0.018 * S], [0.010 * S, 0.022 * S, 0.038 * S]
        ], [0.0045 * S, 0.0038 * S, 0.003 * S], 8, 6);
        const stemMesh = makeMesh('shovel_sprout_stem', stemGeo, matSprout);
        stemMesh.position.set(hw * 0.26, L.bladeBaseY + L.bladeLen * 0.43, 0.036 * S);
        animGroup.add(stemMesh);
        stemGeo.dispose();

        const leafGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0, 0], [0.014 * S, 0.008 * S], [0.026 * S, 0.004 * S], [0.032 * S, -0.004 * S],
            [0.018 * S, -0.012 * S], [0, -0.005 * S]
        ], 0.006 * S, 0.002 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.10);
        for (const [li, rotZ] of [0.45, 2.55].entries()) {
            const leaf = makeMesh(`shovel_sprout_leaf_${li}`, leafGeo, matSprout);
            leaf.position.set(hw * 0.26 + 0.010 * S, L.bladeBaseY + L.bladeLen * 0.452, 0.072 * S);
            leaf.rotation.set(0.35, 0.20, rotZ);
            animGroup.add(leaf);
        }
        leafGeo.dispose();
    }

    rivetGeo.dispose();

    // 7. Standard Blind-Plug Sockets & Analytical Physics Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, L.offhandY, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.bladeTipY, 0.032 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_shovel_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}