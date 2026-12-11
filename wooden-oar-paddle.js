// Asset: wooden_oar_paddle | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center

export const meta = {
    id: 'wooden_oar_paddle',
    name: 'Wooden Oar Paddle',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'rowing_tool'],
    sceneTags: ['paddle', 'oar', 'wood', 'nautical', 'maritime', 'boat', 'tool', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        woodFinish: { type: 'select', group: 'style', default: 'cedar', options: ['cedar', 'oak', 'driftwood'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        paddleLength: { type: 'number', group: 'proportion', default: 1.48, min: 1.24, max: 1.72, step: 0.08 },
        bladeWidth: { type: 'number', group: 'proportion', default: 0.22, min: 0.16, max: 0.28, step: 0.02 },
        hasRopeLanyard: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Cedar Mariner Oar', values: { woodFinish: 'cedar', accentColor: '', paddleLength: 1.48, bladeWidth: 0.22, hasRopeLanyard: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Dinghy Paddle', values: { woodFinish: 'oak', accentColor: '', paddleLength: 1.24, bladeWidth: 0.16, hasRopeLanyard: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand Expedition Oar', values: { woodFinish: 'cedar', accentColor: '', paddleLength: 1.72, bladeWidth: 0.28, hasRopeLanyard: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Tideglow Driftwood Oar', values: { woodFinish: 'driftwood', accentColor: '#00E5FF', paddleLength: 1.56, bladeWidth: 0.22, hasRopeLanyard: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Broad Oak River Paddle', values: { woodFinish: 'oak', accentColor: '#C93B4B', paddleLength: 1.40, bladeWidth: 0.28, hasRopeLanyard: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['wooden_rowboat_dinghy', 'cozy_fishing_rod', 'nautical_brass_lantern', 'rope_dock_cleat'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeLatheProfile, makeBeveledExtrude,
        makeRoundedBox, makeTaperedTube, makeFaceted, makeSkinnedTube,
        wrapRibbonOnSurface, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, drawCivilizationMotif, registerJoint,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const woodFinish = pick(options.woodFinish, ['cedar', 'oak', 'driftwood'], 'cedar');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const paddleLength = clamp(options.paddleLength, 1.24, 1.72, 1.48);
    const bladeWidth = clamp(options.bladeWidth, 0.16, 0.28, 0.22);
    const hasRopeLanyard = options.hasRopeLanyard !== undefined ? Boolean(options.hasRopeLanyard) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ woodFinish, accentColor, paddleLength, bladeWidth, hasRopeLanyard, nightMode, scale: S });

    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: 'rare' });

    const PALETTES = {
        cedar: { wood: '#9C6B3F', woodDark: '#684122', leather: '#5A3A22', rope: '#D8C39E', brass: '#D4A24C', iron: '#3A414A', stripe: '#2F6FD6', glow: '#FF9E2C' },
        oak: { wood: '#B68A56', woodDark: '#78542E', leather: '#4E311E', rope: '#E2D0AC', brass: '#C89844', iron: '#3E4550', stripe: '#C93B4B', glow: '#FFB84D' },
        driftwood: { wood: '#8B857B', woodDark: '#59554E', leather: '#3F3731', rope: '#C9BFA9', brass: '#B6935A', iron: '#353C46', stripe: '#2A9D8F', glow: '#00E5FF' }
    };
    const pal = PALETTES[woodFinish] || PALETTES.cedar;
    const glowHex = resolveHex(accentColor, pal.glow);
    const stripeHex = resolveHex(accentColor, pal.stripe);

    const totalLen = paddleLength * S;
    const lowerLen = totalLen * 0.34;
    const upperLoomLen = totalLen * 0.28;
    const bladeLen = totalLen * 0.38;

    const L = strictLayout({
        S,
        totalLen,
        lowerLen,
        upperLoomLen,
        bladeLen,
        bladeW: bladeWidth * S,
        bladeThickX: 0.032 * S,
        bladeTipY: upperLoomLen + bladeLen,
        rShaftGrip: 0.024 * S,
        rShaftLower: 0.021 * S,
        rShaftOarlock: 0.027 * S,
        rShaftThroat: 0.025 * S,
        rTgrip: 0.021 * S,
        tgripLen: 0.148 * S,
        oarlockY: upperLoomLen * 0.56,
        collarThickX: 0.048 * S,
        rGem: 0.027 * S
    });

    const matWood = makeMat('mat_oar_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood' });
    const matWoodDark = makeMat('mat_oar_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.68, metalness: 0.04, microKind: 'wood' });
    const matLeather = makeMat('mat_oar_leather', 'secondary_trim', { color: pal.leather, roughness: 0.76, metalness: 0.03, microKind: 'leather' });
    const matRope = makeMat('mat_oar_rope', 'cloth_accent', { color: pal.rope, roughness: 0.86, metalness: 0.01, microKind: 'woven_basket' });
    const matBrass = makeMat('mat_oar_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matIron = makeMat('mat_oar_iron', 'metal_hardware', { color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84 });
    const matGem = makeMat('mat_oar_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.woodFinish] || PALETTES.cedar;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_oar_wood) matByName.mat_oar_wood.color.set(p.wood);
        if (matByName.mat_oar_wood_dark) matByName.mat_oar_wood_dark.color.set(p.woodDark);
        if (matByName.mat_oar_leather) matByName.mat_oar_leather.color.set(p.leather);
        if (matByName.mat_oar_rope) matByName.mat_oar_rope.color.set(p.rope);
        if (matByName.mat_oar_brass) matByName.mat_oar_brass.color.set(p.brass);
        if (matByName.mat_oar_iron) matByName.mat_oar_iron.color.set(p.iron);
        if (matByName.mat_oar_gem) {
            matByName.mat_oar_gem.color.set(g);
            setDayEmissive(matByName.mat_oar_gem, g, 0.28);
            setNightEmissive(matByName.mat_oar_gem, g, 1.45);
        }
    });

    // 1. Turned hardwood shaft (watertight lathe from T-grip center into blade throat)
    const shaftBotY = -L.lowerLen + 0.005 * S;
    const shaftTopY = L.upperLoomLen + 0.085 * S;
    const shaftGeo = makeLatheProfile([
        [0, shaftBotY],
        [L.rShaftLower, shaftBotY + 0.006 * S],
        [L.rShaftLower * 1.04, -L.lowerLen * 0.52],
        [L.rShaftGrip, -0.11 * S],
        [L.rShaftGrip * 1.03, 0],
        [L.rShaftGrip, 0.11 * S],
        [L.rShaftOarlock, L.oarlockY],
        [L.rShaftThroat, L.upperLoomLen],
        [L.rShaftThroat * 0.82, shaftTopY - 0.006 * S],
        [0, shaftTopY]
    ], 14);
    animGroup.add(markNamedPart(makeMesh('oar_shaft_main', shaftGeo, matWood)));
    shaftGeo.dispose();

    // 2. Sculpted ergonomic T-grip handle at -Y end
    const halfTgrip = L.tgripLen * 0.5;
    const tgripGeo = makeLatheProfile([
        [0, -halfTgrip],
        [L.rTgrip * 0.86, -halfTgrip + 0.008 * S],
        [L.rTgrip * 1.12, -halfTgrip * 0.56],
        [L.rTgrip * 1.02, 0],
        [L.rTgrip * 1.12, halfTgrip * 0.56],
        [L.rTgrip * 0.86, halfTgrip - 0.008 * S],
        [0, halfTgrip]
    ], 12);
    const tgripMesh = markNamedPart(makeMesh('oar_tgrip_bar', tgripGeo, matWoodDark));
    tgripMesh.rotation.x = Math.PI * 0.5;
    tgripMesh.position.set(0, -L.lowerLen, 0);
    animGroup.add(tgripMesh);
    tgripGeo.dispose();

    const tcapGeo = makeLatheProfile([
        [0, -0.012 * S],
        [L.rTgrip * 0.98, -0.010 * S],
        [L.rTgrip * 1.04, 0.004 * S],
        [L.rTgrip * 0.72, 0.014 * S],
        [0, 0.016 * S]
    ], 12);
    for (const sz of [-1, 1]) {
        const cap = makeMesh(`oar_tgrip_cap_${sz > 0 ? 'f' : 'b'}`, tcapGeo, matBrass);
        cap.rotation.x = sz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
        cap.position.set(0, -L.lowerLen, sz * (halfTgrip - 0.006 * S));
        animGroup.add(cap);
    }
    tcapGeo.dispose();

    const ferruleGeo = makeLatheProfile([
        [0, -0.022 * S],
        [L.rShaftLower + 0.007 * S, -0.020 * S],
        [L.rShaftLower + 0.009 * S, 0],
        [L.rShaftLower + 0.006 * S, 0.024 * S],
        [0, 0.026 * S]
    ], 12);
    const tgripFerrule = markNamedPart(makeMesh('oar_tgrip_ferrule', ferruleGeo, matBrass));
    tgripFerrule.position.set(0, -L.lowerLen + 0.032 * S, 0);
    animGroup.add(tgripFerrule);
    ferruleGeo.dispose();

    // 3. Primary leather spiral grip wrap centered at [0, 0, 0] + brass bolster rings
    const gripWrapGeo = wrapRibbonOnSurface(L.rShaftGrip, -0.102 * S, 0.102 * S, {
        turns: 6.5, samples: 68, thickness: 0.0065 * S, width: 0.026 * S, embed: 0.002 * S, profile: 'strap'
    });
    animGroup.add(markNamedPart(makeMesh('oar_grip_wrap', gripWrapGeo, matLeather)));
    gripWrapGeo.dispose();

    const bolsterGeo = makeLatheProfile([
        [0, -0.012 * S],
        [L.rShaftGrip + 0.008 * S, -0.010 * S],
        [L.rShaftGrip + 0.011 * S, 0],
        [L.rShaftGrip + 0.008 * S, 0.010 * S],
        [0, 0.012 * S]
    ], 12);
    for (const sy of [-1, 1]) {
        const ring = makeMesh(`oar_grip_ring_${sy > 0 ? 'top' : 'bot'}`, bolsterGeo, matBrass);
        ring.position.set(0, sy * 0.112 * S, 0);
        animGroup.add(ring);
    }
    bolsterGeo.dispose();

    // 4. Oarlock leather sleeve, brass stop-button ring & rope lashing
    const sleeveGeo = makeLatheProfile([
        [0, -0.072 * S],
        [L.rShaftOarlock + 0.006 * S, -0.068 * S],
        [L.rShaftOarlock + 0.008 * S, 0],
        [L.rShaftOarlock + 0.006 * S, 0.068 * S],
        [0, 0.072 * S]
    ], 14);
    const oarlockSleeve = markNamedPart(makeMesh('oar_oarlock_sleeve', sleeveGeo, matLeather));
    oarlockSleeve.position.set(0, L.oarlockY, 0);
    animGroup.add(oarlockSleeve);
    sleeveGeo.dispose();

    const stopBtnGeo = makeLatheProfile([
        [0, -0.016 * S],
        [L.rShaftOarlock + 0.016 * S, -0.012 * S],
        [L.rShaftOarlock + 0.019 * S, 0],
        [L.rShaftOarlock + 0.016 * S, 0.012 * S],
        [0, 0.016 * S]
    ], 14);
    const oarlockBtn = markNamedPart(makeMesh('oar_oarlock_button', stopBtnGeo, matBrass));
    oarlockBtn.position.set(0, L.oarlockY + 0.024 * S, 0);
    animGroup.add(oarlockBtn);
    stopBtnGeo.dispose();

    const lashGeo = wrapRibbonOnSurface(L.rShaftOarlock + 0.007 * S, L.oarlockY - 0.056 * S, L.oarlockY - 0.008 * S, {
        turns: 3.5, samples: 40, thickness: 0.005 * S, width: 0.012 * S, embed: 0.0015 * S, profile: 'round'
    });
    animGroup.add(makeMesh('oar_oarlock_lacing', lashGeo, matRope));
    lashGeo.dispose();

    // 5. Sculpted hardwood paddle blade (+Y tip, Z width, X thickness)
    const hw = L.bladeW * 0.5;
    const bl = L.bladeLen;
    const bladePts = [
        [-0.028 * S, -0.012 * S],
        [-hw * 0.56, bl * 0.14],
        [-hw * 0.94, bl * 0.34],
        [-hw, bl * 0.66],
        [-hw * 0.90, bl * 0.88],
        [-hw * 0.44, bl],
        [hw * 0.44, bl],
        [hw * 0.90, bl * 0.88],
        [hw, bl * 0.66],
        [hw * 0.94, bl * 0.34],
        [hw * 0.56, bl * 0.14],
        [0.028 * S, -0.012 * S]
    ];
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, L.bladeThickX, 0.009 * S, {
        axis: 'x', cornerRadius: 0.018 * S, bevelSegments: 2
    }), 0.12);
    const bladeMesh = markNamedPart(makeMesh('oar_blade_main', bladeGeo, matWood));
    bladeMesh.position.set(0, L.upperLoomLen, 0);
    animGroup.add(bladeMesh);
    bladeGeo.dispose();

    // 6. Dual dark-wood structural throat spines (+X and -X, stopping below decal zone)
    const spineLen = bl * 0.34;
    const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, spineLen, 0.044 * S, 0.005 * S, 2, 2.4, 0.62), 0.10);
    for (const sx of [-1, 1]) {
        const spine = makeMesh(`oar_blade_spine_${sx > 0 ? 'pos' : 'neg'}`, spineGeo, matWoodDark);
        spine.position.set(sx * (L.bladeThickX * 0.5 + 0.002 * S), L.upperLoomLen + spineLen * 0.5 + 0.022 * S, 0);
        animGroup.add(spine);
    }
    spineGeo.dispose();

    // 7. Laminated dark-wood outer blade edge rails (+Z and -Z)
    for (const sz of [-1, 1]) {
        const railGeo = makeTaperedTube([
            [0, L.upperLoomLen + bl * 0.16, sz * (hw * 0.58)],
            [0, L.upperLoomLen + bl * 0.36, sz * (hw * 0.94)],
            [0, L.upperLoomLen + bl * 0.66, sz * (hw * 0.99)],
            [0, L.upperLoomLen + bl * 0.87, sz * (hw * 0.89)]
        ], [0.009 * S, 0.013 * S, 0.013 * S, 0.009 * S], 18, 8, { profile: 'd_trim', normalHint: [0, 0, sz] });
        animGroup.add(makeMesh(`oar_blade_edge_${sz > 0 ? 'f' : 'b'}`, railGeo, matWoodDark));
        railGeo.dispose();
    }

    // 8. Sculpted brass throat collar + rivets + compass bezel & tide-pearl core_pivot
    const collarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.032 * S, -0.042 * S],
        [-0.036 * S, -0.012 * S],
        [-hw * 0.44, 0.048 * S],
        [-hw * 0.24, 0.064 * S],
        [0, 0.042 * S],
        [hw * 0.24, 0.064 * S],
        [hw * 0.44, 0.048 * S],
        [0.036 * S, -0.012 * S],
        [0.032 * S, -0.042 * S]
    ], L.collarThickX, 0.008 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.14);
    const throatCollar = markNamedPart(makeMesh('oar_throat_collar', collarGeo, matBrass));
    throatCollar.position.set(0, L.upperLoomLen + 0.012 * S, 0);
    animGroup.add(throatCollar);
    collarGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const riv = makeMesh(`oar_throat_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matIron);
            riv.position.set(sx * (L.collarThickX * 0.5 + 0.001 * S), L.upperLoomLen + 0.034 * S, sz * (hw * 0.22));
            animGroup.add(riv);
        }
    }

    const bezelGeo = new THREE.TorusGeometry(0.024 * S, 0.0055 * S, 6, 14);
    for (const sx of [-1, 1]) {
        const bezel = makeMesh(`oar_compass_bezel_${sx > 0 ? 'pos' : 'neg'}`, bezelGeo, matIron);
        bezel.rotation.y = Math.PI * 0.5;
        bezel.position.set(sx * (L.collarThickX * 0.5 + 0.002 * S), L.upperLoomLen + 0.010 * S, 0);
        animGroup.add(bezel);
    }
    bezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.upperLoomLen + 0.010 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['x'],
        idleMotion: { spinRpm: 12, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
    corePivot.add(makeMesh('oar_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    // 9. Reinforced brass tip shoe + domed rivets at +Y blade tip
    const shoeH = 0.068 * S;
    const tipShoeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw * 0.88, -shoeH],
        [-hw * 0.90, -shoeH * 0.25],
        [-hw * 0.45, 0.008 * S],
        [hw * 0.45, 0.008 * S],
        [hw * 0.90, -shoeH * 0.25],
        [hw * 0.88, -shoeH],
        [hw * 0.58, -shoeH * 0.72],
        [-hw * 0.58, -shoeH * 0.72]
    ], L.bladeThickX + 0.012 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.14);
    const tipShoe = markNamedPart(makeMesh('oar_tip_shoe', tipShoeGeo, matBrass));
    tipShoe.position.set(0, L.bladeTipY, 0);
    animGroup.add(tipShoe);
    tipShoeGeo.dispose();

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tr = makeMesh(`oar_tip_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matIron);
            tr.position.set(sx * ((L.bladeThickX + 0.012 * S) * 0.5 + 0.001 * S), L.bladeTipY - shoeH * 0.52, sz * (hw * 0.52));
            animGroup.add(tr);
        }
    }
    rivetGeo.dispose();

    // 10. 512px Maritime Painted Stripe & Compass Emblem Decals on both +X and -X blade faces
    const bladeDecalMat = makeCanvasDecal('mat_oar_blade_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = stripeHex;
        ctx2d.fillRect(w * 0.08, h * 0.08, w * 0.84, h * 0.11);
        ctx2d.fillRect(w * 0.08, h * 0.81, w * 0.84, h * 0.11);
        ctx2d.fillStyle = pal.rope;
        ctx2d.fillRect(w * 0.08, h * 0.22, w * 0.84, h * 0.04);
        ctx2d.fillRect(w * 0.08, h * 0.74, w * 0.84, h * 0.04);
        drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', {
            primaryColor: pal.brass,
            accentColor: stripeHex,
            transparentBg: true
        });
    }, { width: 512, height: 512, roughness: 0.46, metalness: 0.08 });

    const decalSize = Math.min(L.bladeW * 0.68, bl * 0.34);
    mountSurfaceDecal('oar_blade_decal_pos', bladeMesh, bladeDecalMat, [decalSize, decalSize], {
        face: '+x', surfaceOffset: 0.0045 * S, offsetUV: [0, bl * 0.12], parent: animGroup
    });
    mountSurfaceDecal('oar_blade_decal_neg', bladeMesh, bladeDecalMat, [decalSize, decalSize], {
        face: '-x', surfaceOffset: 0.0045 * S, offsetUV: [0, bl * 0.12], parent: animGroup
    });

    // 11. Optional skinned braided rope wrist-lanyard at -Y pommel
    if (hasRopeLanyard) {
        const ringGeo = new THREE.TorusGeometry(0.018 * S, 0.005 * S, 6, 12);
        const pommelRing = markNamedPart(makeMesh('oar_pommel_ring', ringGeo, matBrass));
        pommelRing.position.set(0, -L.lowerLen - L.rTgrip - 0.006 * S, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const knotGeo = makeRoundedBox(0.022 * S, 0.024 * S, 0.022 * S, 0.008 * S, 2, 2.3);
        const knotMesh = makeMesh('oar_lanyard_knot', knotGeo, matRope);
        knotMesh.position.set(0, -L.lowerLen - L.rTgrip - 0.024 * S, 0);
        animGroup.add(knotMesh);
        knotGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, -L.lowerLen - L.rTgrip - 0.026 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const lanyard = makeSkinnedTube('oar_rope_lanyard', [
            [0, 0, 0],
            [0.008 * S, -0.068 * S, -0.008 * S],
            [0.014 * S, -0.140 * S, -0.012 * S]
        ], [0.012 * S, 0.015 * S, 0.007 * S], matRope, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'round'
        });
        for (const b of lanyard.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    // 12. Standard blind-plug sockets & analytical collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -L.lowerLen, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.bladeTipY + 0.012 * S, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_oar_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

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