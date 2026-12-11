// Asset: steel_halberd | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky medieval vinyl_chibi polearm with crescent axe blade, rear fluke, diamond pike, leather wraps & skinned tassel.

export const meta = {
    id: 'steel_halberd',
    name: 'Steel Halberd',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.90, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_polearm', 'energy_core'],
    sceneTags: ['weapon', 'polearm', 'halberd', 'steel', 'knight', 'paladin', 'medieval', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'rare', options: ['common', 'rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 1.55, min: 1.25, max: 1.85, step: 0.10 },
        axeSize: { type: 'number', group: 'proportion', default: 0.34, min: 0.26, max: 0.44, step: 0.03 },
        hasBannerTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Steel Halberd', values: { rarity: 'rare', accentColor: '', shaftLength: 1.55, axeSize: 0.34, hasBannerTassel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Guard Poleaxe', values: { rarity: 'common', accentColor: '', shaftLength: 1.25, axeSize: 0.26, hasBannerTassel: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Sovereign Halberd', values: { rarity: 'legendary', accentColor: '', shaftLength: 1.85, axeSize: 0.44, hasBannerTassel: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Runic Night Halberd', values: { rarity: 'epic', accentColor: '#00E5FF', shaftLength: 1.65, axeSize: 0.37, hasBannerTassel: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Heavy Executioner Halberd', values: { rarity: 'common', accentColor: '#FF9E2C', shaftLength: 1.45, axeSize: 0.41, hasBannerTassel: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['aegis_kite_shield', 'steel_longsword', 'royal_knight_helm', 'medieval_weapon_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeBeveledExtrude, makeDiamondBlade,
        makeLatheProfile, makeRoundedBox, makeFaceted, makeSkinnedTube,
        wrapRibbonOnSurface, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'epic', 'legendary'], 'rare');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 1.25, 1.85, 1.55);
    const axeSize = clamp(options.axeSize, 0.26, 0.44, 0.34);
    const hasBannerTassel = options.hasBannerTassel !== undefined ? Boolean(options.hasBannerTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ rarity, accentColor, shaftLength, axeSize, hasBannerTassel, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        common: { steel: '#B4C0CC', iron: '#3A414A', trim: '#8E99A8', wood: '#7B5230', grip: '#4A3120', cloth: '#525964', glow: '#FF9E2C' },
        rare: { steel: '#C6D2DE', iron: '#343B44', trim: '#D4A24C', wood: '#8A5C36', grip: '#533522', cloth: '#2F6FD6', glow: '#2F81F7' },
        epic: { steel: '#BECAE0', iron: '#2A2D3B', trim: '#7B64A8', wood: '#69462C', grip: '#3B2838', cloth: '#7A42C8', glow: '#A371F7' },
        legendary: { steel: '#DCE4EC', iron: '#2E343E', trim: '#E0AE4E', wood: '#7D4F2B', grip: '#5A3A22', cloth: '#C93B4B', glow: '#F2A93B' }
    };
    const pal = PALETTES[rarity] || PALETTES.rare;
    const glowHex = resolveHex(accentColor, pal.glow);

    const shaftLen = shaftLength * S;
    const shaftBotY = -shaftLen * 0.44;
    const shaftTopY = shaftLen * 0.56;
    const headH = axeSize * S;
    const headCenterY = shaftTopY + headH * 0.26;
    const socketH = headH * 0.62;
    const spearBaseY = headCenterY + socketH * 0.56;
    const spikeLen = headH * 1.18;

    const L = strictLayout({
        S,
        shaftLen,
        shaftBotY,
        shaftTopY,
        rShaft: 0.021 * S,
        rGrip: 0.025 * S,
        gripHalfH: 0.135 * S,
        offhandY: -0.34 * S,
        offhandHalfH: 0.115 * S,
        rButt: 0.032 * S,
        buttLen: 0.145 * S,
        headH,
        headCenterY,
        socketW: 0.064 * S,
        socketH,
        socketD: 0.088 * S,
        axeReach: headH * 0.88,
        axeThickX: 0.036 * S,
        flukeReach: headH * 0.64,
        flukeThickX: 0.032 * S,
        spearBaseY,
        spikeLen,
        spikeWBase: 0.072 * S,
        spikeWShoulder: 0.088 * S,
        spikeThickX: 0.044 * S,
        spikeTopY: spearBaseY + spikeLen,
        rRivet: 0.010 * S,
        rRing: 0.020 * S,
        hasBannerTassel
    });

    const matSteel = makeMat('mat_wpn_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.23, metalness: 0.56, hdrMetalness: 0.92, microKind: 'metal'
    });
    const matIron = makeMat('mat_wpn_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84, microKind: 'metal'
    });
    const matTrim = makeMat('mat_wpn_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.27, metalness: 0.54, hdrMetalness: 0.88
    });
    const matWood = makeMat('mat_wpn_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood'
    });
    const matGrip = makeMat('mat_wpn_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matCloth = makeMat('mat_wpn_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_wpn_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.rare;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wpn_steel) matByName.mat_wpn_steel.color.set(p.steel);
        if (matByName.mat_wpn_iron) matByName.mat_wpn_iron.color.set(p.iron);
        if (matByName.mat_wpn_trim) matByName.mat_wpn_trim.color.set(p.trim);
        if (matByName.mat_wpn_wood) matByName.mat_wpn_wood.color.set(p.wood);
        if (matByName.mat_wpn_grip) matByName.mat_wpn_grip.color.set(p.grip);
        if (matByName.mat_wpn_cloth) matByName.mat_wpn_cloth.color.set(p.cloth);
        if (matByName.mat_wpn_gem) {
            matByName.mat_wpn_gem.color.set(g);
            setDayEmissive(matByName.mat_wpn_gem, g, 0.28);
            setNightEmissive(matByName.mat_wpn_gem, g, 1.45);
        }
    });

    // 1. Sculpted Wooden Haft (watertight lathe with subtle ergonomic taper)
    const shaftGeo = makeLatheProfile([
        [0, L.shaftBotY],
        [L.rShaft * 0.96, L.shaftBotY],
        [L.rShaft * 1.02, L.offhandY],
        [L.rShaft * 1.00, 0],
        [L.rShaft * 1.06, L.shaftTopY - 0.12 * S],
        [L.rShaft * 1.18, L.shaftTopY + 0.02 * S],
        [0, L.shaftTopY + 0.02 * S]
    ], 12);
    const shaftMesh = markNamedPart(makeMesh('halberd_shaft', shaftGeo, matWood));
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    // 2. Primary Hand Grip (centered strictly at y = 0) & Offhand Grip
    const buildWrappedGrip = (namePrefix, centerY, halfH, turns) => {
        const coreGeo = makeLatheProfile([
            [0, centerY - halfH],
            [L.rGrip * 0.94, centerY - halfH],
            [L.rGrip * 1.04, centerY],
            [L.rGrip * 0.94, centerY + halfH],
            [0, centerY + halfH]
        ], 14);
        const coreMesh = markNamedPart(makeMesh(`${namePrefix}_core`, coreGeo, matGrip));
        animGroup.add(coreMesh);
        coreGeo.dispose();

        const wrapGeo = wrapRibbonOnSurface(
            (y) => L.rGrip * (0.96 + 0.08 * (1 - Math.abs(y - centerY) / halfH)),
            centerY - halfH + 0.014 * S,
            centerY + halfH - 0.014 * S,
            { turns, samples: 44, thickness: 0.005 * S, width: 0.022 * S, embed: 0.002 * S, profile: 'strap' }
        );
        animGroup.add(makeMesh(`${namePrefix}_wrap`, wrapGeo, matGrip));
        wrapGeo.dispose();

        for (const [idx, sgn] of [-1, 1].entries()) {
            const fy = centerY + sgn * (halfH + 0.006 * S);
            const ringGeo = bakeConvexEdgeHighlight(makeLatheProfile([
                [0, fy - 0.014 * S],
                [L.rGrip * 1.12, fy - 0.014 * S],
                [L.rGrip * 1.24, fy],
                [L.rGrip * 1.12, fy + 0.014 * S],
                [0, fy + 0.014 * S]
            ], 12), 0.12);
            animGroup.add(makeMesh(`${namePrefix}_ferrule_${idx === 0 ? 'bot' : 'top'}`, ringGeo, matTrim));
            ringGeo.dispose();
        }
    };
    buildWrappedGrip('halberd_grip_main', 0, L.gripHalfH, 6);
    buildWrappedGrip('halberd_grip_offhand', L.offhandY, L.offhandHalfH, 5);

    // Mid-shaft iron reinforcement collar
    const midBandY = (L.shaftTopY + L.gripHalfH) * 0.48;
    const midBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, midBandY - 0.026 * S],
        [L.rShaft * 1.26, midBandY - 0.026 * S],
        [L.rShaft * 1.38, midBandY],
        [L.rShaft * 1.26, midBandY + 0.026 * S],
        [0, midBandY + 0.026 * S]
    ], 12), 0.12);
    animGroup.add(makeMesh('halberd_shaft_band', midBandGeo, matIron));
    midBandGeo.dispose();

    // 3. Heavy Counterweight Butt-Cap & Faceted End Spike
    const buttCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.shaftBotY - 0.048 * S],
        [L.rButt * 0.85, L.shaftBotY - 0.048 * S],
        [L.rButt * 1.16, L.shaftBotY - 0.018 * S],
        [L.rButt * 1.02, L.shaftBotY + 0.032 * S],
        [L.rShaft * 1.14, L.shaftBotY + 0.068 * S],
        [0, L.shaftBotY + 0.068 * S]
    ], 12), 0.14);
    animGroup.add(markNamedPart(makeMesh('halberd_butt_cap', buttCapGeo, matTrim)));
    buttCapGeo.dispose();

    const buttSpikeGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, L.shaftBotY - L.buttLen],
        [L.rButt * 0.42, L.shaftBotY - L.buttLen * 0.62],
        [L.rButt * 0.82, L.shaftBotY - 0.040 * S],
        [0, L.shaftBotY - 0.040 * S]
    ], 6)), 0.14);
    animGroup.add(makeMesh('halberd_butt_spike', buttSpikeGeo, matSteel));
    buttSpikeGeo.dispose();

    // 4. Lower Head Bolster Collar & Twin Steel Langet Straps with Chunky Rivets
    const bolsterY = L.headCenterY - L.socketH * 0.54;
    const bolsterGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, bolsterY - 0.042 * S],
        [L.rShaft * 1.35, bolsterY - 0.042 * S],
        [L.rShaft * 1.72, bolsterY - 0.010 * S],
        [L.rShaft * 1.88, bolsterY + 0.022 * S],
        [L.rShaft * 1.56, bolsterY + 0.044 * S],
        [0, bolsterY + 0.044 * S]
    ], 12), 0.14);
    animGroup.add(markNamedPart(makeMesh('halberd_neck_bolster', bolsterGeo, matTrim)));
    bolsterGeo.dispose();

    const langetLen = 0.24 * S;
    const langetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, langetLen, 0.032 * S, 0.005 * S, 2, 2.4));
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const langet = makeMesh(`halberd_langet_${tag}`, langetGeo, matIron);
        langet.position.set(sx * (L.rShaft * 1.08), bolsterY - langetLen * 0.52, 0);
        animGroup.add(langet);
        for (let i = 0; i < 3; i++) {
            const ry = bolsterY - (0.052 + i * 0.068) * S;
            const riv = makeMesh(`halberd_langet_rivet_${tag}_${i}`, rivetGeo, matTrim);
            riv.position.set(sx * (L.rShaft * 1.36), ry, 0);
            animGroup.add(riv);
        }
    }
    langetGeo.dispose();

    // 5. Heavy Head Socket Block & Proud Cheek Plates (Layer 1 + Layer 5 Heraldic Decal)
    const headSocketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.socketW, L.socketH, L.socketD, 0.012 * S, 2, 2.5));
    const headSocket = markNamedPart(makeMesh('halberd_socket_block', headSocketGeo, matIron));
    headSocket.position.set(0, L.headCenterY, 0);
    animGroup.add(headSocket);
    headSocketGeo.dispose();

    const cheekPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, L.socketH * 0.72, L.socketD * 0.78, 0.006 * S, 2, 2.4));
    const cheekPlates = {};
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const plate = makeMesh(`halberd_cheek_plate_${tag}`, cheekPlateGeo, matTrim);
        plate.position.set(sx * (L.socketW * 0.48), L.headCenterY, 0);
        animGroup.add(plate);
        cheekPlates[tag] = plate;
        for (const sy of [-1, 1]) {
            const riv = makeMesh(`halberd_socket_rivet_${tag}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matSteel);
            riv.position.set(sx * (L.socketW * 0.56), L.headCenterY + sy * (L.socketH * 0.38), 0);
            animGroup.add(riv);
        }
    }
    cheekPlateGeo.dispose();
    rivetGeo.dispose();

    const crestMat = makeCanvasDecal('mat_halberd_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.iron;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = pal.steel;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.16);
        ctx2d.lineTo(w * 0.78, h * 0.46);
        ctx2d.lineTo(w * 0.5, h * 0.84);
        ctx2d.lineTo(w * 0.22, h * 0.46);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.48, w * 0.11, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.34 });
    mountSurfaceDecal('halberd_crest_l', cheekPlates.l, crestMat, [L.socketD * 0.56, L.socketH * 0.54], {
        face: '+x', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
    });
    mountSurfaceDecal('halberd_crest_r', cheekPlates.r, crestMat, [L.socketD * 0.56, L.socketH * 0.54], {
        face: '-x', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
    });

    // 6. Broad Crescent Axe Blade (+Z Cutting Edge) & Inner Tang Backing
    const axeH = L.headH;
    const axeReach = L.axeReach;
    const axeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.012 * S, -axeH * 0.22],
        [axeReach * 0.34, -axeH * 0.30],
        [axeReach * 0.76, -axeH * 0.56],
        [axeReach * 0.96, -axeH * 0.24],
        [axeReach, 0.015 * S],
        [axeReach * 0.92, axeH * 0.32],
        [axeReach * 0.70, axeH * 0.58],
        [axeReach * 0.32, axeH * 0.28],
        [0.012 * S, axeH * 0.22]
    ], L.axeThickX, 0.010 * S, { axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2 }), 0.16);
    const axeMesh = markNamedPart(makeMesh('halberd_axe_blade', axeGeo, matSteel));
    axeMesh.position.set(0, L.headCenterY, 0);
    animGroup.add(axeMesh);
    axeGeo.dispose();

    const tangGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.016 * S, -axeH * 0.16],
        [axeReach * 0.44, -axeH * 0.24],
        [axeReach * 0.54, 0],
        [axeReach * 0.44, axeH * 0.24],
        [0.016 * S, axeH * 0.16]
    ], L.axeThickX * 1.24, 0.006 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.12);
    const tangMesh = makeMesh('halberd_axe_tang', tangGeo, matIron);
    tangMesh.position.set(0, L.headCenterY, 0);
    animGroup.add(tangMesh);
    tangGeo.dispose();

    // 7. Rear Armor-Piercing Fluke / Crow's Beak (-Z)
    const fReach = L.flukeReach;
    const flukeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.012 * S, axeH * 0.16],
        [-fReach * 0.46, axeH * 0.15],
        [-fReach * 0.84, axeH * 0.04],
        [-fReach, -axeH * 0.18],
        [-fReach * 0.62, -axeH * 0.06],
        [-0.012 * S, -axeH * 0.12]
    ], L.flukeThickX, 0.008 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.16);
    const flukeMesh = markNamedPart(makeMesh('halberd_rear_fluke', flukeGeo, matSteel));
    flukeMesh.position.set(0, L.headCenterY + axeH * 0.04, 0);
    animGroup.add(flukeMesh);
    flukeGeo.dispose();

    // 8. Upper Spear-Base Collar, Energy Core Gem (core_pivot) & Top Diamond Pike (+Y)
    const upperCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.spearBaseY - 0.036 * S],
        [0.042 * S, L.spearBaseY - 0.036 * S],
        [0.052 * S, L.spearBaseY - 0.008 * S],
        [0.044 * S, L.spearBaseY + 0.022 * S],
        [0, L.spearBaseY + 0.022 * S]
    ], 12), 0.14);
    animGroup.add(markNamedPart(makeMesh('halberd_spear_collar', upperCollarGeo, matTrim)));
    upperCollarGeo.dispose();

    const cradleY = L.spearBaseY + 0.036 * S;
    const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.064 * S, 0.058 * S, 0.006 * S, 2, 2.4));
    for (const sx of [-1, 1]) {
        const cheek = makeMesh(`halberd_core_cradle_${sx > 0 ? 'l' : 'r'}`, cradleGeo, matIron);
        cheek.position.set(sx * 0.034 * S, cradleY, 0);
        animGroup.add(cheek);
    }
    cradleGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, cradleY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)), 0.14);
    corePivot.add(makeMesh('halberd_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    const spikeGeo = bakeConvexEdgeHighlight(
        makeDiamondBlade(L.spikeLen, L.spikeWBase, L.spikeWShoulder, L.spikeThickX, 0.34),
        0.16
    );
    const spikeMesh = markNamedPart(makeMesh('halberd_top_spike', spikeGeo, matSteel));
    spikeMesh.position.set(0, L.spearBaseY + 0.016 * S, 0);
    animGroup.add(spikeMesh);
    spikeGeo.dispose();

    // 9. Optional Skinned Heraldic Neck Tassel (structure knob)
    if (L.hasBannerTassel) {
        const ringY = bolsterY - 0.034 * S;
        const ringZ = -L.rShaft * 1.48;
        const ringGeo = new THREE.TorusGeometry(L.rRing, 0.006 * S, 6, 12);
        const tasselRing = makeMesh('halberd_tassel_ring', ringGeo, matTrim);
        tasselRing.position.set(0, ringY, ringZ);
        tasselRing.rotation.y = Math.PI * 0.5;
        animGroup.add(tasselRing);
        ringGeo.dispose();

        const capGeo = makeLatheProfile([
            [0, -0.024 * S],
            [0.018 * S, -0.024 * S],
            [0.014 * S, 0.008 * S],
            [0, 0.008 * S]
        ], 10);
        const tasselCap = makeMesh('halberd_tassel_cap', capGeo, matTrim);
        tasselCap.position.set(0, ringY - 0.016 * S, ringZ - 0.004 * S);
        animGroup.add(tasselCap);
        capGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, ringY - 0.024 * S, ringZ - 0.004 * S], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('halberd_tassel', [
            [0, 0, 0],
            [0.006 * S, -0.072 * S, -0.018 * S],
            [0.010 * S, -0.148 * S, -0.028 * S]
        ], [0.016 * S, 0.026 * S, 0.009 * S], matCloth, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    // 10. Sockets & Analytical Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, L.offhandY, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.spikeTopY + 0.016 * S, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider([shaftMesh, headSocket, spikeMesh], { name: 'col_halberd_shaft', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });
    addAutoCollider([axeMesh, flukeMesh, headSocket], { name: 'col_halberd_head', type: 'box', parentNode: animGroup, layer: 'equipment' });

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