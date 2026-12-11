// Asset: farm_pitchfork | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl_chibi 2-handed farm pitchfork with curved forged tines, spiral leather grips,
// blacksmith brand decal, asymmetric harvest charm lantern (core_pivot), and skinned gingham ribbon.

export const meta = {
    id: 'farm_pitchfork',
    name: 'Farm Pitchfork',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'harvest_tool'],
    sceneTags: ['weapon', 'tool', 'pitchfork', 'farm', 'harvest', 'polearm', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        woodFinish: { type: 'select', group: 'style', default: 'warm_ash', options: ['warm_ash', 'dark_oak', 'painted_barn'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 1.18, min: 0.94, max: 1.42, step: 0.08 },
        tineCount: { type: 'select', group: 'structure', default: '4', options: ['3', '4', '5'] },
        hasHarvestCharm: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Harvest Ash 4-Tine',
            values: { woodFinish: 'warm_ash', accentColor: '', shaftLength: 1.18, tineCount: '4', hasHarvestCharm: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Barn Trio Fork',
            values: { woodFinish: 'warm_ash', accentColor: '', shaftLength: 0.94, tineCount: '3', hasHarvestCharm: false, nightMode: false, scale: 0.88 }
        },
        grand_max: {
            label: 'Grand 5-Tine Hayfork',
            values: { woodFinish: 'dark_oak', accentColor: '', shaftLength: 1.42, tineCount: '5', hasHarvestCharm: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Firefly Night Harvest',
            values: { woodFinish: 'dark_oak', accentColor: '#FF9E2C', shaftLength: 1.26, tineCount: '4', hasHarvestCharm: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Painted Homestead Fork',
            values: { woodFinish: 'painted_barn', accentColor: '#C93B4B', shaftLength: 1.10, tineCount: '3', hasHarvestCharm: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['wooden_hay_wagon', 'rustic_farm_barn', 'golden_wheat_sheaf', 'straw_hat_farmer'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeLatheProfile, makeBeveledExtrude,
        makeRoundedBox, makeTaperedTube, makeFaceted, makeSkinnedTube,
        wrapRibbonOnSurface, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const woodFinish = pick(options.woodFinish, ['warm_ash', 'dark_oak', 'painted_barn'], 'warm_ash');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 0.94, 1.42, 1.18);
    const tineCount = pick(String(options.tineCount ?? '4'), ['3', '4', '5'], '4');
    const hasHarvestCharm = options.hasHarvestCharm !== undefined ? Boolean(options.hasHarvestCharm) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);
    const tineCountNum = Number(tineCount);

    setAppliedOptions({ woodFinish, accentColor, shaftLength, tineCount, hasHarvestCharm, nightMode, scale: S });

    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: 'rare' });

    const PALETTES = {
        warm_ash: { wood: '#9C6B3F', steel: '#B8C4D0', iron: '#3A414A', brass: '#D4A24C', leather: '#5A3A22', ribbon: '#C93B4B', straw: '#E2C285', glow: '#FF9E2C' },
        dark_oak: { wood: '#6E4726', steel: '#A6B4C2', iron: '#2E343D', brass: '#C8963E', leather: '#462C1A', ribbon: '#2F6FD6', straw: '#D8B672', glow: '#FF9E2C' },
        painted_barn: { wood: '#A63A3E', steel: '#C2CDD8', iron: '#363C45', brass: '#DFB056', leather: '#523420', ribbon: '#3B8C5A', straw: '#EAD092', glow: '#FFD166' }
    };
    const pal = PALETTES[woodFinish] || PALETTES.warm_ash;
    const ribbonHex = resolveHex(accentColor, pal.ribbon);
    const glowHex = resolveHex(accentColor, pal.glow);

    const yokeSpanMap = { 3: 0.30, 4: 0.38, 5: 0.46 };
    const shaftLenS = shaftLength * S;
    const shaftBotY = -shaftLenS * 0.44;
    const shaftTopY = shaftLenS * 0.56;
    const socketH = 0.165 * S;
    const yokeY = shaftTopY + socketH * 0.86;
    const tineLen = 0.42 * S;

    const L = strictLayout({
        S,
        shaftLen: shaftLenS,
        shaftBotY,
        shaftTopY,
        offhandY: -shaftLenS * 0.28,
        rShaft: 0.024 * S,
        rGrip: 0.028 * S,
        gripHalfLen: 0.135 * S,
        offhandHalfLen: 0.115 * S,
        socketH,
        rSocketBot: 0.032 * S,
        rSocketTop: 0.042 * S,
        yokeY,
        yokeW: (yokeSpanMap[tineCountNum] || 0.38) * S,
        yokeH: 0.068 * S,
        yokeThickX: 0.046 * S,
        tineLen,
        rTineBase: 0.017 * S,
        rTineTip: 0.0065 * S,
        tineScoopX: 0.052 * S,
        tipY: yokeY + 0.02 * S + tineLen,
        tineCountNum
    });

    const matWood = makeMat('mat_fork_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood', weathering: 'subtle'
    });
    const matSteel = makeMat('mat_fork_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
    });
    const matIron = makeMat('mat_fork_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84, microKind: 'metal', weathering: 'subtle'
    });
    const matBrass = makeMat('mat_fork_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matLeather = makeMat('mat_fork_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.76, metalness: 0.04, microKind: 'leather'
    });
    const matRibbon = makeMat('mat_fork_ribbon', 'cloth_accent', {
        color: ribbonHex, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matStraw = makeMat('mat_fork_straw', 'primary_surface', {
        color: pal.straw, roughness: 0.86, metalness: 0.02, microKind: 'woven_basket'
    });
    const matGem = makeMat('mat_fork_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.woodFinish] || PALETTES.warm_ash;
        const rib = rHex(applied.accentColor, p.ribbon);
        const glw = rHex(applied.accentColor, p.glow);
        if (matByName.mat_fork_wood) matByName.mat_fork_wood.color.set(p.wood);
        if (matByName.mat_fork_steel) matByName.mat_fork_steel.color.set(p.steel);
        if (matByName.mat_fork_iron) matByName.mat_fork_iron.color.set(p.iron);
        if (matByName.mat_fork_brass) matByName.mat_fork_brass.color.set(p.brass);
        if (matByName.mat_fork_leather) matByName.mat_fork_leather.color.set(p.leather);
        if (matByName.mat_fork_ribbon) matByName.mat_fork_ribbon.color.set(rib);
        if (matByName.mat_fork_straw) matByName.mat_fork_straw.color.set(p.straw);
        if (matByName.mat_fork_gem) {
            matByName.mat_fork_gem.color.set(glw);
            setDayEmissive(matByName.mat_fork_gem, glw, 0.28);
            setNightEmissive(matByName.mat_fork_gem, glw, 1.45);
        }
    });

    // 1. Continuous Ergonomic Turned Hardwood Shaft (watertight lathe)
    const shaftPts = [
        [0, L.shaftBotY],
        [L.rShaft * 1.18, L.shaftBotY + 0.015 * S],
        [L.rShaft * 1.04, L.shaftBotY + 0.065 * S],
        [L.rShaft * 1.06, L.offhandY - L.offhandHalfLen],
        [L.rShaft * 1.12, L.offhandY],
        [L.rShaft * 1.04, L.offhandY + L.offhandHalfLen],
        [L.rShaft * 1.02, -L.gripHalfLen],
        [L.rGrip, 0],
        [L.rShaft * 1.03, L.gripHalfLen],
        [L.rShaft * 0.96, L.shaftTopY * 0.52],
        [L.rShaft * 1.14, L.shaftTopY - 0.04 * S],
        [L.rShaft * 1.18, L.shaftTopY + 0.02 * S],
        [0, L.shaftTopY + 0.025 * S]
    ];
    const shaftGeo = makeLatheProfile(shaftPts, 14);
    const shaftMesh = markNamedPart(makeMesh('pitchfork_shaft', shaftGeo, matWood));
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    // 2. Sculpted Forged Butt-Cap Counterweight & Hanging Ring
    const buttCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.shaftBotY - 0.062 * S],
        [L.rShaft * 0.92, L.shaftBotY - 0.056 * S],
        [L.rShaft * 1.48, L.shaftBotY - 0.032 * S],
        [L.rShaft * 1.38, L.shaftBotY - 0.008 * S],
        [L.rShaft * 1.24, L.shaftBotY + 0.055 * S],
        [L.rShaft * 1.08, L.shaftBotY + 0.068 * S],
        [0, L.shaftBotY + 0.068 * S]
    ], 12), 0.12);
    animGroup.add(markNamedPart(makeMesh('shaft_butt_cap', buttCapGeo, matIron)));
    buttCapGeo.dispose();

    const buttRingGeo = new THREE.TorusGeometry(0.024 * S, 0.0065 * S, 6, 12);
    const buttRing = makeMesh('shaft_hang_ring', buttRingGeo, matBrass);
    buttRing.position.set(0, L.shaftBotY - 0.072 * S, 0);
    buttRing.rotation.y = Math.PI * 0.5;
    animGroup.add(buttRing);
    buttRingGeo.dispose();

    // 3. Primary & Offhand Spiral Leather Wraps + Brass Ferrule Rings
    const primaryWrapGeo = wrapRibbonOnSurface(L.rGrip + 0.001 * S, -L.gripHalfLen, L.gripHalfLen, {
        turns: 6.5, samples: 44, thickness: 0.0055 * S, width: 0.030 * S, embed: 0.002 * S, profile: 'strap'
    });
    animGroup.add(markNamedPart(makeMesh('primary_grip_wrap', primaryWrapGeo, matLeather)));
    primaryWrapGeo.dispose();

    const offhandWrapGeo = wrapRibbonOnSurface(L.rShaft * 1.12, L.offhandY - L.offhandHalfLen, L.offhandY + L.offhandHalfLen, {
        turns: 5.5, samples: 38, thickness: 0.005 * S, width: 0.028 * S, embed: 0.002 * S, startDeg: 45, profile: 'strap'
    });
    animGroup.add(markNamedPart(makeMesh('offhand_grip_wrap', offhandWrapGeo, matLeather)));
    offhandWrapGeo.dispose();

    const ferruleYList = [
        { name: 'ferrule_grip_top', y: L.gripHalfLen + 0.004 * S, r: L.rGrip * 1.12 },
        { name: 'ferrule_grip_bot', y: -L.gripHalfLen - 0.004 * S, r: L.rGrip * 1.12 },
        { name: 'ferrule_offhand_top', y: L.offhandY + L.offhandHalfLen + 0.004 * S, r: L.rShaft * 1.20 },
        { name: 'ferrule_offhand_bot', y: L.offhandY - L.offhandHalfLen - 0.004 * S, r: L.rShaft * 1.20 }
    ];
    for (const f of ferruleYList) {
        const fGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.014 * S], [f.r * 0.96, -0.014 * S], [f.r * 1.10, -0.008 * S],
            [f.r * 1.12, 0], [f.r * 1.10, 0.008 * S], [f.r * 0.96, 0.014 * S], [0, 0.014 * S]
        ], 12), 0.10);
        const fMesh = makeMesh(f.name, fGeo, matBrass);
        fMesh.position.set(0, f.y, 0);
        animGroup.add(fMesh);
        fGeo.dispose();
    }

    // Mid-shaft iron reinforcement collar + domed rivets
    const midBandY = L.shaftTopY * 0.52;
    const midBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.024 * S], [L.rShaft * 1.08, -0.024 * S], [L.rShaft * 1.22, -0.016 * S],
        [L.rShaft * 1.24, 0], [L.rShaft * 1.22, 0.016 * S], [L.rShaft * 1.08, 0.024 * S], [0, 0.024 * S]
    ], 12), 0.12);
    const midBand = makeMesh('shaft_mid_band', midBandGeo, matIron);
    midBand.position.set(0, midBandY, 0);
    animGroup.add(midBand);
    midBandGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const riv = makeMesh(`mid_band_rivet_${i}`, rivetGeo, matBrass);
        riv.position.set(Math.cos(ang) * L.rShaft * 1.24, midBandY, Math.sin(ang) * L.rShaft * 1.24);
        animGroup.add(riv);
    }

    // 4. Forged Socket Ferrule, Tang Straps & Blacksmith Brand Decal
    const socketBotY = L.shaftTopY - 0.055 * S;
    const socketGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rSocketBot * 0.98, 0.006 * S],
        [L.rSocketBot * 1.14, 0.020 * S],
        [L.rSocketBot * 1.06, 0.048 * S],
        [L.rSocketTop * 0.96, L.socketH * 0.65],
        [L.rSocketTop * 1.18, L.socketH * 0.88],
        [L.rSocketTop * 1.04, L.socketH],
        [0, L.socketH + 0.008 * S]
    ], 12), 0.14);
    const socketMesh = markNamedPart(makeMesh('fork_socket_ferrule', socketGeo, matIron));
    socketMesh.position.set(0, socketBotY, 0);
    animGroup.add(socketMesh);
    socketGeo.dispose();

    // Twin tang straps extending down the wood shaft on +Z/-Z with chunky rivets
    for (const sz of [-1, 1]) {
        const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.135 * S, 0.012 * S, 0.004 * S, 2, 2.4));
        const strap = makeMesh(`tang_strap_${sz > 0 ? 'f' : 'b'}`, strapGeo, matIron);
        strap.position.set(0, socketBotY - 0.048 * S, sz * (L.rShaft * 1.08));
        animGroup.add(strap);
        strapGeo.dispose();

        for (const ry of [-0.025, -0.078]) {
            const riv = makeMesh(`tang_rivet_${sz > 0 ? 'f' : 'b'}_${ry < -0.05 ? 'lo' : 'hi'}`, rivetGeo, matBrass);
            riv.position.set(0, socketBotY + ry * S, sz * (L.rShaft * 1.24));
            animGroup.add(riv);
        }
    }

    // Forged neck bolster & flat maker's brand plaque (+X and -X faces)
    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rSocketTop * 1.88, 0.068 * S, 0.058 * S, 0.010 * S, 2, 2.5));
    const plaqueMesh = markNamedPart(makeMesh('fork_maker_plaque', plaqueGeo, matIron));
    plaqueMesh.position.set(0, socketBotY + L.socketH * 0.56, 0);
    animGroup.add(plaqueMesh);
    plaqueGeo.dispose();

    const brandMat = makeCanvasDecal('mat_fork_brand', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2B3038';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.strokeStyle = pal.straw;
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.80);
        ctx2d.lineTo(w * 0.5, h * 0.22);
        ctx2d.stroke();
        for (let k = 0; k < 3; k++) {
            const ky = h * (0.30 + k * 0.14);
            ctx2d.fillStyle = pal.brass;
            ctx2d.beginPath();
            ctx2d.ellipse(w * 0.36, ky, 18, 9, -0.55, 0, Math.PI * 2);
            ctx2d.ellipse(w * 0.64, ky, 18, 9, 0.55, 0, Math.PI * 2);
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('FARM', w * 0.5, h * 0.90, w - 36);
    }, { width: 256, height: 256, roughness: 0.32, metalness: 0.28 });
    mountSurfaceDecal('fork_brand_decal_l', plaqueMesh, brandMat, [0.044 * S, 0.052 * S], { face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('fork_brand_decal_r', plaqueMesh, brandMat, [0.044 * S, 0.052 * S], { face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup });

    // 5. Sculpted Forged Fork Yoke Crossbar (spans ±Z, thickness X)
    const hw = L.yokeW * 0.5;
    const yokePts = [
        [-hw - 0.018 * S, 0.022 * S],
        [-hw * 0.72, -0.022 * S],
        [-0.042 * S, -0.042 * S],
        [0.042 * S, -0.042 * S],
        [hw * 0.72, -0.022 * S],
        [hw + 0.018 * S, 0.022 * S],
        [hw + 0.006 * S, 0.044 * S],
        [hw * 0.56, 0.022 * S],
        [0, 0.036 * S],
        [-hw * 0.56, 0.022 * S],
        [-hw - 0.006 * S, 0.044 * S]
    ];
    const yokeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(yokePts, L.yokeThickX, 0.010 * S, {
        axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
    }), 0.15);
    const yokeMesh = markNamedPart(makeMesh('fork_yoke_bar', yokeGeo, matIron));
    yokeMesh.position.set(0, L.yokeY, 0);
    animGroup.add(yokeMesh);
    yokeGeo.dispose();

    // Center brass forge boss & yoke side rivets (both +X and -X faces)
    const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.yokeThickX * 1.18, 0.052 * S, 0.064 * S, 0.012 * S, 2, 2.5));
    const bossMesh = makeMesh('yoke_center_boss', bossGeo, matBrass);
    bossMesh.position.set(0, L.yokeY - 0.004 * S, 0);
    animGroup.add(bossMesh);
    bossGeo.dispose();

    const yokeGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0)));
    for (const sx of [-1, 1]) {
        const yGem = makeMesh(`yoke_ember_stud_${sx > 0 ? 'l' : 'r'}`, yokeGemGeo, matGem, false);
        yGem.position.set(sx * (L.yokeThickX * 0.60), L.yokeY - 0.004 * S, 0);
        animGroup.add(yGem);

        for (const sz of [-1, 1]) {
            const riv = makeMesh(`yoke_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
            riv.position.set(sx * (L.yokeThickX * 0.50), L.yokeY - 0.002 * S, sz * (hw * 0.58));
            animGroup.add(riv);
        }
    }
    yokeGemGeo.dispose();
    rivetGeo.dispose();

    // 6. Sculpted Curved Forged Tines (3, 4, or 5 tines with scoop curve & shoulder collars)
    for (let i = 0; i < L.tineCountNum; i++) {
        const frac = L.tineCountNum === 1 ? 0 : (i / (L.tineCountNum - 1)) * 2 - 1;
        const zBase = frac * hw;
        const zFlare = frac * (hw + 0.028 * S);
        const outerCurveBoost = Math.abs(frac) * 0.016 * S;
        const baseY = L.yokeY + 0.012 * S + Math.abs(frac) * 0.014 * S;
        const microTiltZ = (rand() - 0.5) * 0.004 * S;

        // Shoulder bolster collar at tine root
        const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.014 * S], [L.rTineBase * 1.18, -0.014 * S], [L.rTineBase * 1.38, 0],
            [L.rTineBase * 1.24, 0.016 * S], [L.rTineBase * 1.02, 0.024 * S], [0, 0.024 * S]
        ], 10), 0.12);
        const collar = makeMesh(`tine_collar_${i}`, collarGeo, matIron);
        collar.position.set(0, baseY + 0.006 * S, zBase);
        animGroup.add(collar);
        collarGeo.dispose();

        // Curved forged steel tine with subtle scoop along +X and gentle outward splay
        const tinePts = [
            [0, baseY - 0.012 * S, zBase],
            [-L.tineScoopX * 0.16, baseY + L.tineLen * 0.24, zBase + (zFlare - zBase) * 0.45],
            [L.tineScoopX * 0.18 + outerCurveBoost, baseY + L.tineLen * 0.58, zFlare + microTiltZ],
            [L.tineScoopX * 0.72 + outerCurveBoost, baseY + L.tineLen * 0.84, zFlare * 0.99 + microTiltZ],
            [L.tineScoopX + outerCurveBoost, baseY + L.tineLen, zFlare * 0.96 + microTiltZ]
        ];
        const tineRadii = [
            L.rTineBase * 1.05,
            L.rTineBase * 0.92,
            L.rTineBase * 0.76,
            L.rTineBase * 0.52,
            L.rTineTip
        ];
        const tineGeo = bakeConvexEdgeHighlight(makeTaperedTube(tinePts, tineRadii, 12, 8, {
            profile: 'rect', squareness: 0.55, capEnds: true, normalHint: [1, 0, 0]
        }), 0.16);
        const tineMesh = markNamedPart(makeMesh(`fork_tine_${i}`, tineGeo, matSteel));
        animGroup.add(tineMesh);
        tineGeo.dispose();
    }

    // 7. Asymmetric Harvest Charm Lantern (core_pivot), Twine, Wheat Tufts & Skinned Ribbon
    if (hasHarvestCharm) {
        const charmAnchorY = socketBotY + 0.028 * S;
        const twineGeo = wrapRibbonOnSurface(L.rSocketBot * 1.15, charmAnchorY - 0.024 * S, charmAnchorY + 0.024 * S, {
            turns: 3.5, samples: 30, thickness: 0.0055 * S, width: 0.012 * S, embed: 0.0015 * S, profile: 'round'
        });
        animGroup.add(makeMesh('charm_twine_wrap', twineGeo, matStraw));
        twineGeo.dispose();

        const hookGeo = new THREE.TorusGeometry(0.015 * S, 0.0045 * S, 6, 12);
        const hookMesh = makeMesh('charm_brass_hook', hookGeo, matBrass);
        hookMesh.position.set(0.020 * S, charmAnchorY - 0.012 * S, L.rSocketBot * 1.38);
        animGroup.add(hookMesh);
        hookGeo.dispose();

        // Firefly harvest lantern core under core_pivot (role: 'energy_core')
        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0.024 * S, charmAnchorY - 0.056 * S, L.rSocketBot * 1.56], {
            role: 'energy_core', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
        corePivot.add(makeMesh('charm_firefly_core', gemGeo, matGem, false));
        gemGeo.dispose();

        const capTopGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0.016 * S], [0.022 * S, 0.016 * S], [0.018 * S, 0.028 * S], [0.008 * S, 0.036 * S], [0, 0.038 * S]
        ], 8), 0.10);
        corePivot.add(makeMesh('charm_cage_top', capTopGeo, matBrass));
        capTopGeo.dispose();

        const capBotGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.034 * S], [0.010 * S, -0.030 * S], [0.020 * S, -0.018 * S], [0, -0.016 * S]
        ], 8), 0.10);
        corePivot.add(makeMesh('charm_cage_bot', capBotGeo, matBrass));
        capBotGeo.dispose();

        // Skinned harvest gingham cloth ribbon (hanging <= 0.155 m)
        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [-0.016 * S, charmAnchorY - 0.010 * S, L.rSocketBot * 1.28], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const ribbon = makeSkinnedTube('harvest_cloth_ribbon', [
            [0, 0, 0],
            [-0.012 * S, -0.068 * S, 0.018 * S],
            [-0.020 * S, -0.148 * S, 0.028 * S]
        ], [0.014 * S, 0.022 * S, 0.012 * S], matRibbon, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.20
        });
        for (const b of ribbon.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }

        // Asymmetric caught golden wheat stalks nestled against outer +Z tine
        const wheatOffsets = [
            { z0: hw * 0.72, y0: L.yokeY + 0.055 * S, tiltZ: 0.075 * S, len: 0.145 * S },
            { z0: hw * 0.84, y0: L.yokeY + 0.042 * S, tiltZ: -0.055 * S, len: 0.125 * S }
        ];
        for (const [idx, w] of wheatOffsets.entries()) {
            const wPts = [
                [-0.008 * S, w.y0, w.z0 - 0.02 * S],
                [0.012 * S, w.y0 + w.len * 0.48, w.z0 + w.tiltZ * 0.5],
                [0.022 * S, w.y0 + w.len, w.z0 + w.tiltZ]
            ];
            const wGeo = makeTaperedTube(wPts, [0.005 * S, 0.011 * S, 0.004 * S], 8, 6, { capEnds: true });
            animGroup.add(makeMesh(`harvest_wheat_stalk_${idx}`, wGeo, matStraw));
            wGeo.dispose();
        }
    }

    // 8. Standard Handheld Weapon Sockets & Analytical Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, L.offhandY, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [L.tineScoopX, L.tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_farm_pitchfork', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}