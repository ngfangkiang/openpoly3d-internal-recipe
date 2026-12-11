// Asset: iron_halberd | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky medieval two-handed forged iron halberd with honed steel crescent edge, rear armor-piercing fluke, diamond spearhead, spiral leather grips, and skinned war tassel.

export const meta = {
    id: 'iron_halberd',
    name: 'Iron Halberd',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_polearm', 'energy_core'],
    sceneTags: ['weapon', 'halberd', 'polearm', 'iron', 'medieval', 'knight', 'dwarf', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'forged_iron', options: ['forged_iron', 'veteran_steel', 'gilded_guard'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 1.56, min: 1.32, max: 1.84, step: 0.08 },
        axeHeadScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.84, max: 1.22, step: 0.06 },
        hasWarTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.18, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Forged Garrison Halberd', values: { finish: 'forged_iron', accentColor: '', shaftLength: 1.56, axeHeadScale: 1.0, hasWarTassel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Short Watch Poleaxe', values: { finish: 'veteran_steel', accentColor: '', shaftLength: 1.32, axeHeadScale: 0.84, hasWarTassel: false, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Royal Citadel Halberd', values: { finish: 'gilded_guard', accentColor: '', shaftLength: 1.84, axeHeadScale: 1.22, hasWarTassel: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Ember-Forged Halberd', values: { finish: 'forged_iron', accentColor: '#FF6B00', shaftLength: 1.60, axeHeadScale: 1.06, hasWarTassel: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Heavy Cleaver Halberd', values: { finish: 'gilded_guard', accentColor: '#C93B4B', shaftLength: 1.48, axeHeadScale: 1.18, hasWarTassel: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['iron_tower_shield', 'castle_guard_halberdier', 'medieval_weapon_rack', 'forged_iron_longsword'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeLatheProfile, makeRoundedBox,
        makeBeveledExtrude, makeRecessedPanel, makeDiamondBlade,
        makeFaceted, makeSkinnedTube, wrapRibbonOnSurface,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['forged_iron', 'veteran_steel', 'gilded_guard'], 'forged_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 1.32, 1.84, 1.56);
    const axeHeadScale = clamp(options.axeHeadScale, 0.84, 1.22, 1.0);
    const hasWarTassel = options.hasWarTassel !== undefined ? Boolean(options.hasWarTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.18, 1.0);

    setAppliedOptions({ finish, accentColor, shaftLength, axeHeadScale, hasWarTassel, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags,
        rarity: finish === 'gilded_guard' ? 'epic' : finish === 'veteran_steel' ? 'rare' : 'uncommon'
    });

    const PALETTES = {
        forged_iron: { iron: '#3A414A', steel: '#B8C4D0', brass: '#9E8356', wood: '#7C522E', grip: '#4A2F1C', tassel: '#C93B4B', glow: '#FF9E2C' },
        veteran_steel: { iron: '#4B5460', steel: '#D0DAE4', brass: '#8D97A5', wood: '#6E4726', grip: '#3E2A1E', tassel: '#2F6FD6', glow: '#58C4FF' },
        gilded_guard: { iron: '#2F3640', steel: '#DCE4EC', brass: '#D4A24C', wood: '#6A4224', grip: '#5A3A22', tassel: '#B52B3C', glow: '#FFB84D' }
    };
    const pal = PALETTES[finish] || PALETTES.forged_iron;
    const glowHex = resolveHex(accentColor, pal.glow);

    const headScale = axeHeadScale * S;
    const totalShaft = shaftLength * S;
    const shaftBotY = -totalShaft * 0.37;
    const shaftTopY = totalShaft * 0.63;
    const headCenterY = shaftTopY + 0.045 * headScale;
    const socketH = 0.25 * headScale;
    const crownCollarTopY = headCenterY + socketH * 0.5 + 0.048 * headScale;
    const spearLen = 0.34 * headScale;

    const L = strictLayout({
        S,
        headScale,
        totalShaft,
        shaftBotY,
        shaftTopY,
        rShaft: 0.023 * S,
        rGrip: 0.027 * S,
        mainGripLen: 0.26 * S,
        offhandY: totalShaft * 0.24,
        offhandGripLen: 0.22 * S,
        headCenterY,
        socketW: 0.058 * headScale,
        socketH,
        socketD: 0.072 * headScale,
        axeBodyThickX: 0.036 * headScale,
        axeEdgeThickX: 0.018 * headScale,
        flukeThickX: 0.032 * headScale,
        crownCollarTopY,
        spearLen,
        spearTipY: crownCollarTopY - 0.016 * headScale + spearLen,
        langetLen: 0.36 * S,
        rRivet: 0.0085 * S,
        hasWarTassel
    });

    const matIron = makeMat('mat_hlb_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, weathering: roleProfile.weatheringPreset
    });
    const matSteel = makeMat('mat_hlb_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matBrass = makeMat('mat_hlb_brass', 'secondary_trim', {
        color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matWood = makeMat('mat_hlb_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood'
    });
    const matGrip = makeMat('mat_hlb_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.76, metalness: 0.03, microKind: 'leather'
    });
    const matTassel = makeMat('mat_hlb_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matEmber = makeMat('mat_hlb_ember', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.forged_iron;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_hlb_iron) matByName.mat_hlb_iron.color.set(p.iron);
        if (matByName.mat_hlb_steel) matByName.mat_hlb_steel.color.set(p.steel);
        if (matByName.mat_hlb_brass) matByName.mat_hlb_brass.color.set(p.brass);
        if (matByName.mat_hlb_wood) matByName.mat_hlb_wood.color.set(p.wood);
        if (matByName.mat_hlb_grip) matByName.mat_hlb_grip.color.set(p.grip);
        if (matByName.mat_hlb_tassel) matByName.mat_hlb_tassel.color.set(p.tassel);
        if (matByName.mat_hlb_ember) {
            matByName.mat_hlb_ember.color.set(g);
            setDayEmissive(matByName.mat_hlb_ember, g, 0.24);
            setNightEmissive(matByName.mat_hlb_ember, g, 1.50);
        }
    });

    // Layer 1: Contoured Hardwood Polearm Shaft + Counterweight Butt-Spike
    const shaftGeo = makeLatheProfile([
        [0, L.shaftBotY],
        [L.rShaft * 0.92, L.shaftBotY + 0.01 * S],
        [L.rShaft * 1.04, -L.mainGripLen * 0.55],
        [L.rShaft * 1.12, 0],
        [L.rShaft * 1.04, L.mainGripLen * 0.55],
        [L.rShaft * 0.98, L.offhandY - L.offhandGripLen * 0.6],
        [L.rShaft * 1.08, L.offhandY],
        [L.rShaft * 1.00, L.offhandY + L.offhandGripLen * 0.6],
        [L.rShaft * 1.16, L.shaftTopY - 0.06 * S],
        [L.rShaft * 1.24, L.shaftTopY + 0.02 * S],
        [0, L.shaftTopY + 0.025 * S]
    ], 10);
    const shaftMesh = markNamedPart(makeMesh('halberd_shaft_main', shaftGeo, matWood));
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    const buttCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.shaftBotY - 0.095 * S],
        [L.rShaft * 0.55, L.shaftBotY - 0.088 * S],
        [L.rShaft * 1.48, L.shaftBotY - 0.032 * S],
        [L.rShaft * 1.36, L.shaftBotY + 0.012 * S],
        [L.rShaft * 1.24, L.shaftBotY + 0.068 * S],
        [L.rShaft * 1.04, L.shaftBotY + 0.085 * S],
        [0, L.shaftBotY + 0.088 * S]
    ], 10), 0.14);
    const buttCollar = markNamedPart(makeMesh('halberd_butt_collar', buttCollarGeo, matIron));
    animGroup.add(buttCollar);
    buttCollarGeo.dispose();

    const buttSpikeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.shaftBotY - 0.215 * S],
        [L.rShaft * 0.42, L.shaftBotY - 0.145 * S],
        [L.rShaft * 0.88, L.shaftBotY - 0.075 * S],
        [0, L.shaftBotY - 0.065 * S]
    ], 4), 0.16);
    const buttSpike = markNamedPart(makeMesh('halberd_butt_spike', buttSpikeGeo, matSteel));
    animGroup.add(buttSpike);
    buttSpikeGeo.dispose();

    // Layer 2: Primary & Offhand Spiral Leather Grips + Forged Ferrules
    const buildGripSection = (tag, centerY, gripLen, turns) => {
        const y0 = centerY - gripLen * 0.5;
        const y1 = centerY + gripLen * 0.5;
        const wrapGeo = wrapRibbonOnSurface(
            (y, t) => L.rGrip * (0.98 + 0.08 * Math.sin(t * Math.PI)),
            y0, y1,
            { turns, samples: 44, thickness: 0.008 * S, width: 0.022 * S, embed: 0.003 * S, profile: 'strap' }
        );
        const wrapMesh = markNamedPart(makeMesh(`halberd_grip_wrap_${tag}`, wrapGeo, matGrip));
        animGroup.add(wrapMesh);
        wrapGeo.dispose();

        for (const [idx, fy] of [y0 - 0.012 * S, y1 + 0.012 * S].entries()) {
            const ferGeo = bakeConvexEdgeHighlight(makeLatheProfile([
                [0, fy - 0.018 * S],
                [L.rShaft * 1.22, fy - 0.016 * S],
                [L.rShaft * 1.38, fy],
                [L.rShaft * 1.22, fy + 0.016 * S],
                [0, fy + 0.018 * S]
            ], 12), 0.12);
            const ferMesh = makeMesh(`halberd_ferrule_${tag}_${idx === 0 ? 'bot' : 'top'}`, ferGeo, matBrass);
            animGroup.add(ferMesh);
            ferGeo.dispose();
        }
    };
    buildGripSection('main', 0, L.mainGripLen, 6.5);
    buildGripSection('offhand', L.offhandY, L.offhandGripLen, 5.5);

    // Forged Iron Langets (Reinforcement Straps along Upper Shaft) + Domed Rivets
    const langetY = L.shaftTopY - L.langetLen * 0.5 + 0.02 * S;
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    const langetSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, L.langetLen, 0.022 * S, 0.004 * S, 2, 2.4), 0.12);
    for (const sx of [-1, 1]) {
        const langet = makeMesh(`halberd_langet_${sx > 0 ? 'l' : 'r'}`, langetSideGeo, matIron);
        langet.position.set(sx * (L.rShaft * 1.05), langetY, 0);
        animGroup.add(langet);
        for (let i = 0; i < 3; i++) {
            const ry = langetY - L.langetLen * 0.34 + i * (L.langetLen * 0.34);
            const riv = makeMesh(`halberd_langet_rivet_${sx > 0 ? 'l' : 'r'}_${i}`, rivetGeo, matBrass);
            riv.position.set(sx * (L.rShaft * 1.05 + 0.005 * S), ry, 0);
            animGroup.add(riv);
        }
    }
    langetSideGeo.dispose();

    const langetFBGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, L.langetLen * 0.82, 0.012 * S, 0.004 * S, 2, 2.4), 0.12);
    for (const sz of [-1, 1]) {
        const langet = makeMesh(`halberd_langet_${sz > 0 ? 'f' : 'b'}`, langetFBGeo, matIron);
        langet.position.set(0, langetY + L.langetLen * 0.09, sz * (L.rShaft * 1.05));
        animGroup.add(langet);
    }
    langetFBGeo.dispose();

    // Layer 3: Heavy Halberd Head Socket, Stepped Collars & Recessed Cheek Plates
    const neckCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.headCenterY - L.socketH * 0.5 - 0.056 * L.headScale],
        [L.rShaft * 1.32, L.headCenterY - L.socketH * 0.5 - 0.050 * L.headScale],
        [L.rShaft * 1.72, L.headCenterY - L.socketH * 0.5 - 0.022 * L.headScale],
        [L.rShaft * 1.56, L.headCenterY - L.socketH * 0.5 + 0.014 * L.headScale],
        [0, L.headCenterY - L.socketH * 0.5 + 0.018 * L.headScale]
    ], 12), 0.14);
    const neckCollar = markNamedPart(makeMesh('halberd_neck_collar', neckCollarGeo, matBrass));
    animGroup.add(neckCollar);
    neckCollarGeo.dispose();

    const socketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.socketW, L.socketH, L.socketD, 0.012 * L.headScale, 2, 2.4), 0.14);
    const socketMesh = markNamedPart(makeMesh('halberd_head_socket', socketGeo, matIron));
    socketMesh.position.set(0, L.headCenterY, 0);
    animGroup.add(socketMesh);
    socketGeo.dispose();

    for (const sx of [-1, 1]) {
        const cheekGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
            0.016 * L.headScale, L.socketH * 0.72, L.socketD * 0.74,
            0.011 * L.headScale, 0.005 * L.headScale, 0.004 * L.headScale,
            { upAxis: sx > 0 ? '+x' : '-x' }
        ), 0.12);
        const cheek = makeMesh(`halberd_socket_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matBrass);
        cheek.position.set(sx * (L.socketW * 0.5 + 0.005 * L.headScale), L.headCenterY, 0);
        animGroup.add(cheek);
        cheekGeo.dispose();
    }

    const crownCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.headCenterY + L.socketH * 0.5 - 0.012 * L.headScale],
        [L.rShaft * 1.58, L.headCenterY + L.socketH * 0.5 - 0.006 * L.headScale],
        [L.rShaft * 1.88, L.headCenterY + L.socketH * 0.5 + 0.016 * L.headScale],
        [L.rShaft * 1.38, L.crownCollarTopY],
        [0, L.crownCollarTopY + 0.004 * L.headScale]
    ], 12), 0.14);
    const crownCollar = markNamedPart(makeMesh('halberd_crown_collar', crownCollarGeo, matBrass));
    animGroup.add(crownCollar);
    crownCollarGeo.dispose();

    // Layer 4: Chunky Crescent Axe Blade (+Z), Honed Steel Edge, Rear Fluke (-Z) & Diamond Spearhead (+Y)
    const hS = L.headScale;
    const axeBodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.016 * hS, -0.105 * hS],
        [0.165 * hS, -0.156 * hS],
        [0.226 * hS, -0.066 * hS],
        [0.240 * hS, 0.016 * hS],
        [0.214 * hS, 0.106 * hS],
        [0.156 * hS, 0.166 * hS],
        [0.016 * hS, 0.102 * hS]
    ], L.axeBodyThickX, 0.009 * hS, { axis: 'x', cornerRadius: 0.014 * hS, bevelSegments: 2 }), 0.16);
    const axeBody = markNamedPart(makeMesh('halberd_axe_blade', axeBodyGeo, matIron));
    axeBody.position.set(0, L.headCenterY, 0);
    animGroup.add(axeBody);
    axeBodyGeo.dispose();

    const axeEdgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.136 * hS, -0.146 * hS],
        [0.184 * hS, -0.174 * hS],
        [0.254 * hS, -0.072 * hS],
        [0.268 * hS, 0.016 * hS],
        [0.240 * hS, 0.116 * hS],
        [0.174 * hS, 0.184 * hS],
        [0.132 * hS, 0.148 * hS],
        [0.190 * hS, 0.088 * hS],
        [0.210 * hS, 0.014 * hS],
        [0.194 * hS, -0.062 * hS]
    ], L.axeEdgeThickX, 0.006 * hS, { axis: 'x', cornerRadius: 0.010 * hS, bevelSegments: 2 }), 0.18);
    const axeEdge = markNamedPart(makeMesh('halberd_axe_edge', axeEdgeGeo, matSteel));
    axeEdge.position.set(0, L.headCenterY, 0);
    animGroup.add(axeEdge);
    axeEdgeGeo.dispose();

    // Guild Forged Heraldry Decal on Both Flat Sides of the Axe Blade
    const guildCrestMat = makeCanvasDecal('mat_hlb_guild_crest', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.iron;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.36, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = pal.brass;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.22);
        ctx2d.lineTo(w * 0.72, h * 0.42);
        ctx2d.lineTo(w * 0.64, h * 0.76);
        ctx2d.lineTo(w * 0.5, h * 0.84);
        ctx2d.lineTo(w * 0.36, h * 0.76);
        ctx2d.lineTo(w * 0.28, h * 0.42);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.34);
        ctx2d.lineTo(w * 0.60, h * 0.52);
        ctx2d.lineTo(w * 0.5, h * 0.70);
        ctx2d.lineTo(w * 0.40, h * 0.52);
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.32, metalness: 0.42, clipCircle: true });
    for (const sx of [-1, 1]) {
        mountSurfaceDecal(`halberd_axe_crest_${sx > 0 ? 'l' : 'r'}`, axeBody, guildCrestMat, [0.11 * hS, 0.11 * hS], {
            face: sx > 0 ? '+x' : '-x', shape: 'circle', offsetUV: [0.01 * hS, 0.005 * hS],
            surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }

    // Rear Armor-Piercing Fluke (-Z) + Reinforcement Gusset
    const flukeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.016 * hS, 0.064 * hS],
        [-0.128 * hS, 0.050 * hS],
        [-0.220 * hS, -0.022 * hS],
        [-0.198 * hS, -0.052 * hS],
        [-0.114 * hS, -0.008 * hS],
        [-0.016 * hS, -0.048 * hS]
    ], L.flukeThickX, 0.007 * hS, { axis: 'x', cornerRadius: 0.009 * hS, bevelSegments: 2 }), 0.16);
    const flukeMesh = markNamedPart(makeMesh('halberd_back_fluke', flukeGeo, matSteel));
    flukeMesh.position.set(0, L.headCenterY + 0.014 * hS, 0);
    animGroup.add(flukeMesh);
    flukeGeo.dispose();

    const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.flukeThickX * 1.28, 0.115 * hS, 0.064 * hS, 0.010 * hS, 2, 2.4), 0.12);
    const gussetMesh = makeMesh('halberd_fluke_gusset', gussetGeo, matIron);
    gussetMesh.position.set(0, L.headCenterY + 0.014 * hS, -0.046 * hS);
    animGroup.add(gussetMesh);
    gussetGeo.dispose();

    // Top Diamond-Section Thrusting Spear Spike (+Y)
    const spearGeo = bakeConvexEdgeHighlight(makeDiamondBlade(
        L.spearLen, 0.068 * hS, 0.086 * hS, 0.040 * hS, 0.26
    ), 0.18);
    const spearMesh = markNamedPart(makeMesh('halberd_spear_spike', spearGeo, matSteel));
    spearMesh.position.set(0, L.crownCollarTopY - 0.016 * hS, 0);
    animGroup.add(spearMesh);
    spearGeo.dispose();

    const spearBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * hS, 0.068 * hS, 0.082 * hS, 0.010 * hS, 2, 2.4), 0.12);
    const spearBase = makeMesh('halberd_spear_base', spearBaseGeo, matIron);
    spearBase.position.set(0, L.crownCollarTopY + 0.022 * hS, 0);
    animGroup.add(spearBase);
    spearBaseGeo.dispose();

    // Decorative Head Socket Rivets
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const riv = makeMesh(`halberd_socket_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matSteel);
            riv.position.set(sx * (L.socketW * 0.5 + 0.008 * hS), L.headCenterY + sy * (L.socketH * 0.36), 0);
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    // Layer 5: Forge-Ember Core (core_pivot) & Optional Skinned War Tassel + Collar Lugs
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.headCenterY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * hS, 0)), 0.12);
    for (const sx of [-1, 1]) {
        const coreGem = makeMesh(`halberd_forge_core_${sx > 0 ? 'l' : 'r'}`, coreGemGeo, matEmber, false);
        coreGem.position.set(sx * (L.socketW * 0.5 + 0.010 * hS), 0, 0);
        coreGem.scale.set(0.45, 1.15, 0.82);
        corePivot.add(coreGem);
    }
    coreGemGeo.dispose();

    if (L.hasWarTassel) {
        const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * hS, 0.026 * hS, 0.024 * hS, 0.007 * hS, 2, 2.4), 0.14);
        for (const sx of [-1, 1]) {
            const lug = makeMesh(`halberd_collar_lug_${sx > 0 ? 'l' : 'r'}`, lugGeo, matIron);
            lug.position.set(sx * (L.rShaft * 1.92), L.headCenterY - L.socketH * 0.5 - 0.020 * hS, 0);
            animGroup.add(lug);
        }
        lugGeo.dispose();

        const ringY = L.headCenterY - L.socketH * 0.5 - 0.038 * hS;
        const ringZ = -(L.rShaft * 1.56 + 0.016 * S);
        const ringGeo = new THREE.TorusGeometry(0.018 * S, 0.0055 * S, 6, 12);
        const tasselRing = markNamedPart(makeMesh('halberd_tassel_ring', ringGeo, matBrass));
        tasselRing.position.set(0, ringY, ringZ);
        tasselRing.rotation.y = Math.PI * 0.5;
        animGroup.add(tasselRing);
        ringGeo.dispose();

        const capGeo = makeLatheProfile([
            [0, -0.024 * S],
            [0.016 * S, -0.020 * S],
            [0.011 * S, 0.004 * S],
            [0, 0.008 * S]
        ], 8);
        const tasselCap = makeMesh('halberd_tassel_cap', capGeo, matBrass);
        tasselCap.position.set(0, ringY - 0.014 * S, ringZ - 0.004 * S);
        animGroup.add(tasselCap);
        capGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, ringY - 0.026 * S, ringZ - 0.004 * S], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('halberd_war_tassel', [
            [0, 0, 0], [0.006 * S, -0.068 * S, -0.012 * S], [0.012 * S, -0.142 * S, -0.020 * S]
        ], [0.018 * S, 0.028 * S, 0.010 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.28
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    // Strongly-Bound Sockets & Physics Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, L.offhandY, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.spearTipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });

    addAutoCollider(animGroup, { name: 'col_halberd_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });
    addCollider({
        name: 'col_halberd_head', type: 'box', parentNode: animGroup,
        center: [0, L.headCenterY + 0.05 * hS, 0.02 * hS],
        halfExtents: [0.048 * hS, 0.26 * hS, 0.25 * hS],
        layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}