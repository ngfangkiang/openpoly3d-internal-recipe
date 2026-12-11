// Asset: boar_hunting_spear | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl-chibi medieval boar hunting spear (Saufeder) with broad leaf blade, winged boar-stopper cross-lugs, reinforced ashwood shaft, and skinned hunter tassel.
export const meta = {
    id: 'boar_hunting_spear',
    name: 'Boar Hunting Spear',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'polearm'],
    sceneTags: ['weapon', 'spear', 'polearm', 'boar_spear', 'hunting', 'ranger', 'medieval', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 1.16, min: 0.92, max: 1.40, step: 0.08 },
        lugWidth: { type: 'number', group: 'proportion', default: 0.26, min: 0.18, max: 0.34, step: 0.04 },
        hasHunterTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Boar Spear', values: { rarity: 'epic', accentColor: '', shaftLength: 1.16, lugWidth: 0.26, hasHunterTassel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Short Hunting Javelin', values: { rarity: 'rare', accentColor: '', shaftLength: 0.92, lugWidth: 0.18, hasHunterTassel: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand Tusk-Breaker', values: { rarity: 'legendary', accentColor: '', shaftLength: 1.40, lugWidth: 0.34, hasHunterTassel: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Moonlit Stalker Spear', values: { rarity: 'epic', accentColor: '#00E5FF', shaftLength: 1.24, lugWidth: 0.26, hasHunterTassel: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Heavy Winged Partisan', values: { rarity: 'legendary', accentColor: '#FF9E2C', shaftLength: 1.08, lugWidth: 0.34, hasHunterTassel: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['forest_ranger_character', 'wild_boar_mount', 'hunter_camp_rack', 'iron_hunting_trap'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildHeroBlade, wrapRibbonOnSurface,
        makeLatheProfile, makeBeveledExtrude, makeRoundedBox, makeTaperedTube, makeFaceted, makeSkinnedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 0.92, 1.40, 1.16);
    const lugWidth = clamp(options.lugWidth, 0.18, 0.34, 0.26);
    const hasHunterTassel = options.hasHunterTassel !== undefined ? Boolean(options.hasHunterTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, shaftLength, lugWidth, hasHunterTassel, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { blade: '#B8C4D0', brass: '#9EA8B4', iron: '#3A414A', wood: '#8A5E36', grip: '#4A301E', tassel: '#3B8C5A', tusk: '#EDE4D0', glow: '#2F81F7' },
        epic: { blade: '#C8D4E0', brass: '#D4A24C', iron: '#333942', wood: '#9C6B3F', grip: '#5A3A22', tassel: '#C93B4B', tusk: '#F5EBD6', glow: '#FF9E2C' },
        legendary: { blade: '#DCE6F0', brass: '#E2B454', iron: '#2A2F38', wood: '#6E4726', grip: '#42281A', tassel: '#9E2A3B', tusk: '#FFF6E5', glow: '#FFB830' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const shaftLenVal = shaftLength * S;
    const shaftBotVal = -shaftLenVal * 0.44;
    const shaftTopVal = shaftLenVal * 0.56;
    const lugYVal = shaftTopVal + 0.048 * S;

    const L = strictLayout({
        S,
        shaftLen: shaftLenVal,
        shaftBotY: shaftBotVal,
        shaftTopY: shaftTopVal,
        rShaft: 0.024 * S,
        rGrip: 0.027 * S,
        primaryGripHalf: 0.105 * S,
        offhandY: -shaftLenVal * 0.255,
        offhandHalf: 0.078 * S,
        rSocket: 0.036 * S,
        lugY: lugYVal,
        lugW: lugWidth * S,
        lugThickX: 0.056 * S,
        ricassoY: lugYVal + 0.064 * S,
        bladeBaseY: lugYVal + 0.082 * S,
        bladeLen: (0.40 + (shaftLength - 0.92) * 0.14) * S,
        bladeWBase: 0.132 * S,
        bladeWShoulder: 0.168 * S,
        bladeThickX: 0.046 * S,
        ferruleLen: 0.095 * S,
        buttSpikeLen: 0.115 * S,
        rRivet: 0.0095 * S,
        rGem: 0.030 * S
    });

    const matBlade = makeMat('mat_wpn_blade', 'metal_hardware', { color: pal.blade, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92 });
    const matBrass = makeMat('mat_wpn_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88 });
    const matIron = makeMat('mat_wpn_iron', 'metal_hardware', { color: pal.iron, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.82 });
    const matShaft = makeMat('mat_wpn_shaft', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood' });
    const matGrip = makeMat('mat_wpn_grip', 'secondary_trim', { color: pal.grip, roughness: 0.76, metalness: 0.04, microKind: 'leather' });
    const matTusk = makeMat('mat_wpn_tusk', 'organic_skin', { color: pal.tusk, roughness: 0.54, metalness: 0.02, microKind: 'horn_bone' });
    const matTassel = makeMat('mat_wpn_tassel', 'cloth_accent', { color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matGem = makeMat('mat_wpn_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wpn_blade) matByName.mat_wpn_blade.color.set(p.blade);
        if (matByName.mat_wpn_brass) matByName.mat_wpn_brass.color.set(p.brass);
        if (matByName.mat_wpn_iron) matByName.mat_wpn_iron.color.set(p.iron);
        if (matByName.mat_wpn_shaft) matByName.mat_wpn_shaft.color.set(p.wood);
        if (matByName.mat_wpn_grip) matByName.mat_wpn_grip.color.set(p.grip);
        if (matByName.mat_wpn_tassel) matByName.mat_wpn_tassel.color.set(p.tassel);
        if (matByName.mat_wpn_tusk) matByName.mat_wpn_tusk.color.set(p.tusk);
        if (matByName.mat_wpn_gem) {
            matByName.mat_wpn_gem.color.set(g);
            setDayEmissive(matByName.mat_wpn_gem, g, 0.30);
            setNightEmissive(matByName.mat_wpn_gem, g, 1.45);
        }
    });

    // 1. Sculpted Ashwood Polearm Shaft (watertight closed lathe with subtle ergonomic swells)
    const shaftGeo = makeLatheProfile([
        [0, L.shaftBotY],
        [L.rShaft * 0.92, L.shaftBotY + 0.01 * S],
        [L.rShaft * 0.96, L.offhandY - L.offhandHalf],
        [L.rShaft * 1.02, L.offhandY],
        [L.rShaft * 0.96, L.offhandY + L.offhandHalf],
        [L.rShaft * 0.98, -L.primaryGripHalf],
        [L.rShaft * 1.05, 0],
        [L.rShaft * 1.00, L.primaryGripHalf],
        [L.rShaft * 1.04, L.shaftTopY - 0.14 * S],
        [L.rShaft * 1.18, L.shaftTopY - 0.02 * S],
        [0, L.shaftTopY]
    ], 14);
    const shaftMesh = markNamedPart(makeMesh('spear_wood_shaft', shaftGeo, matShaft));
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    // 2. Primary Ergonomic Spiral Leather Grip (strictly centered at [0, 0, 0]) + Brass Bolsters
    const gripPrimaryGeo = wrapRibbonOnSurface(L.rGrip, -L.primaryGripHalf, L.primaryGripHalf, {
        turns: 6.5, samples: 64, thickness: 0.008 * S, width: 0.026 * S, embed: 0.004 * S, profile: 'strap'
    });
    animGroup.add(markNamedPart(makeMesh('spear_grip_primary', gripPrimaryGeo, matGrip)));
    gripPrimaryGeo.dispose();

    const bolsterGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.014 * S], [L.rGrip * 1.12, -0.014 * S], [L.rGrip * 1.38, -0.005 * S],
        [L.rGrip * 1.38, 0.005 * S], [L.rGrip * 1.12, 0.014 * S], [0, 0.014 * S]
    ], 12), 0.12);
    for (const [idx, yPos] of [L.primaryGripHalf + 0.010 * S, -L.primaryGripHalf - 0.010 * S].entries()) {
        const bMesh = makeMesh(`spear_grip_bolster_${idx === 0 ? 'top' : 'bot'}`, bolsterGeo, matBrass);
        bMesh.position.set(0, yPos, 0);
        animGroup.add(bMesh);
    }

    // 3. Secondary Offhand Leather Grip + Brass Stop Rings (two-handed polearm support)
    const gripOffGeo = wrapRibbonOnSurface(L.rGrip * 0.96, L.offhandY - L.offhandHalf, L.offhandY + L.offhandHalf, {
        turns: 5, samples: 52, thickness: 0.0075 * S, width: 0.024 * S, embed: 0.004 * S, profile: 'strap'
    });
    animGroup.add(markNamedPart(makeMesh('spear_grip_offhand', gripOffGeo, matGrip)));
    gripOffGeo.dispose();

    for (const [idx, yPos] of [L.offhandY + L.offhandHalf + 0.009 * S, L.offhandY - L.offhandHalf - 0.009 * S].entries()) {
        const ringMesh = makeMesh(`spear_offhand_ring_${idx === 0 ? 'top' : 'bot'}`, bolsterGeo, matBrass);
        ringMesh.position.set(0, yPos, 0);
        ringMesh.scale.set(0.92, 0.85, 0.92);
        animGroup.add(ringMesh);
    }
    bolsterGeo.dispose();

    // 4. Butt-End Iron Ferrule & Faceted Ground-Brace Counterweight Spike
    const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.shaftBotY - L.ferruleLen],
        [L.rShaft * 1.34, L.shaftBotY - L.ferruleLen + 0.012 * S],
        [L.rShaft * 1.24, L.shaftBotY - L.ferruleLen * 0.35],
        [L.rShaft * 1.32, L.shaftBotY + 0.018 * S],
        [L.rShaft * 1.12, L.shaftBotY + 0.032 * S],
        [0, L.shaftBotY + 0.032 * S]
    ], 10), 0.14);
    animGroup.add(markNamedPart(makeMesh('spear_butt_ferrule', ferruleGeo, matIron)));
    ferruleGeo.dispose();

    const buttSpikeGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, L.shaftBotY - L.ferruleLen - L.buttSpikeLen],
        [L.rShaft * 0.55, L.shaftBotY - L.ferruleLen - L.buttSpikeLen * 0.52],
        [L.rShaft * 1.26, L.shaftBotY - L.ferruleLen + 0.016 * S],
        [0, L.shaftBotY - L.ferruleLen + 0.016 * S]
    ], 6)), 0.16);
    animGroup.add(markNamedPart(makeMesh('spear_butt_spike', buttSpikeGeo, matBlade)));
    buttSpikeGeo.dispose();

    // 5. Reinforced Conical Iron Socket Sleeve & Dual Shaft Langet Straps
    const socketGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.shaftTopY - 0.105 * S],
        [L.rShaft * 1.26, L.shaftTopY - 0.095 * S],
        [L.rShaft * 1.42, L.shaftTopY - 0.068 * S],
        [L.rShaft * 1.32, L.shaftTopY - 0.032 * S],
        [L.rSocket * 1.14, L.lugY - 0.018 * S],
        [L.rSocket * 1.06, L.lugY + 0.025 * S],
        [0, L.lugY + 0.025 * S]
    ], 12), 0.14);
    animGroup.add(markNamedPart(makeMesh('spear_iron_socket', socketGeo, matIron)));
    socketGeo.dispose();

    const langetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.22 * S, 0.014 * S, 0.004 * S, 2, 2.4), 0.12);
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sz of [-1, 1]) {
        const tag = sz > 0 ? 'f' : 'b';
        const langet = makeMesh(`spear_langet_${tag}`, langetGeo, matIron);
        langet.position.set(0, L.shaftTopY - 0.175 * S, sz * (L.rShaft * 0.96));
        animGroup.add(langet);
        for (const [rIdx, ry] of [L.shaftTopY - 0.125 * S, L.shaftTopY - 0.235 * S].entries()) {
            const riv = makeMesh(`spear_langet_rivet_${tag}_${rIdx}`, rivetGeo, matBrass);
            riv.position.set(0, ry, sz * (L.rShaft * 0.96 + 0.007 * S));
            animGroup.add(riv);
        }
    }
    langetGeo.dispose();

    // 6. Signature Boar-Stopper Winged Cross-Lugs (flaring along ±Z in the blade plane)
    const hw = L.lugW * 0.5;
    const lugGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, 0.044 * S], [-hw * 0.72, -0.024 * S], [0, -0.042 * S],
        [hw * 0.72, -0.024 * S], [hw, 0.044 * S], [hw * 0.86, 0.072 * S],
        [hw * 0.36, 0.028 * S], [0, 0.048 * S], [-hw * 0.36, 0.028 * S], [-hw * 0.86, 0.072 * S]
    ], L.lugThickX, 0.010 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.15);
    const lugMesh = markNamedPart(makeMesh('spear_boar_lugs', lugGeo, matBrass));
    lugMesh.position.set(0, L.lugY, 0);
    animGroup.add(lugMesh);
    lugGeo.dispose();

    const lugCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lugThickX * 0.82, 0.042 * S, 0.042 * S, 0.011 * S, 2, 2.5), 0.14);
    for (const sz of [-1, 1]) {
        const zTag = sz > 0 ? 'f' : 'b';
        const cap = makeMesh(`spear_lug_cap_${zTag}`, lugCapGeo, matIron);
        cap.position.set(0, L.lugY + 0.048 * S, sz * (hw - 0.010 * S));
        animGroup.add(cap);
        for (const sx of [-1, 1]) {
            const riv = makeMesh(`spear_lug_rivet_${sx > 0 ? 'l' : 'r'}_${zTag}`, rivetGeo, matBlade);
            riv.position.set(sx * (L.lugThickX * 0.48), L.lugY + 0.008 * S, sz * (hw * 0.52));
            animGroup.add(riv);
        }
    }
    lugCapGeo.dispose();
    rivetGeo.dispose();

    // 7. Reinforced Ricasso Cheek Collar & Dual Boar-Tusk Heraldic Decals (+X / -X)
    const ricassoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lugThickX * 0.90, 0.105 * S, L.bladeWBase * 1.08, 0.013 * S, 2, 2.5), 0.12);
    const ricassoMesh = markNamedPart(makeMesh('spear_ricasso_collar', ricassoGeo, matIron));
    ricassoMesh.position.set(0, L.ricassoY, 0);
    animGroup.add(ricassoMesh);
    ricassoGeo.dispose();

    const crestMat = makeCanvasDecal('mat_wpn_boar_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.iron;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.strokeStyle = pal.tusk;
        ctx2d.lineWidth = 14;
        ctx2d.lineCap = 'round';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.36, h * 0.56, w * 0.22, Math.PI * 0.55, Math.PI * 1.45);
        ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.arc(w * 0.64, h * 0.56, w * 0.22, -Math.PI * 0.45, Math.PI * 0.45);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.22);
        ctx2d.lineTo(w * 0.68, h * 0.54);
        ctx2d.lineTo(w * 0.5, h * 0.80);
        ctx2d.lineTo(w * 0.32, h * 0.54);
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.30, metalness: 0.28 });
    mountSurfaceDecal('spear_crest_l', ricassoMesh, crestMat, [0.068 * S, 0.068 * S], { face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('spear_crest_r', ricassoMesh, crestMat, [0.068 * S, 0.068 * S], { face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup });

    // 8. Localized Core Amber/Rune Stone under Standard core_pivot
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.lugY + 0.002 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)), 0.12);
    corePivot.add(makeMesh('spear_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    // 9. Broad Leaf-Shaped Faceted Boar Spearhead (+Y tip, ±Z cutting edges, X spine)
    const bladeRes = buildHeroBlade({ blade: matBlade, core: matIron, emissive: matGem }, {
        scale: S, length: L.bladeLen, widthBase: L.bladeWBase, widthShoulder: L.bladeWShoulder,
        thickX: L.bladeThickX, hasFuller: true, hasRunes: roleProfile.enableEnergyCore || nightMode
    });
    bladeRes.group.position.set(0, L.bladeBaseY, 0);
    animGroup.add(markNamedPart(bladeRes.group));

    // 10. Optional Hunter's Skinned Tassel Ribbon & Curved Boar-Tusk Trophy Charms
    if (hasHunterTassel) {
        const lashGeo = wrapRibbonOnSurface(L.rSocket * 1.02, L.shaftTopY - 0.055 * S, L.shaftTopY + 0.008 * S, {
            turns: 3.5, samples: 40, thickness: 0.007 * S, width: 0.018 * S, embed: 0.003 * S, profile: 'strap'
        });
        animGroup.add(markNamedPart(makeMesh('spear_trophy_lashing', lashGeo, matGrip)));
        lashGeo.dispose();

        for (const sx of [-1, 1]) {
            const tuskGeo = makeTaperedTube([
                [sx * L.rSocket * 0.72, L.shaftTopY - 0.018 * S, -L.rSocket * 0.35],
                [sx * L.rSocket * 1.62, L.shaftTopY - 0.058 * S, -L.rSocket * 0.92],
                [sx * L.rSocket * 1.98, L.shaftTopY - 0.022 * S, -L.rSocket * 1.18]
            ], [0.012 * S, 0.009 * S, 0.0025 * S], 12, 8);
            animGroup.add(makeMesh(`spear_tusk_charm_${sx > 0 ? 'l' : 'r'}`, tuskGeo, matTusk));
            tuskGeo.dispose();
        }

        const ringY = L.lugY - 0.036 * S;
        const ringZ = -L.rSocket * 1.10;
        const ringGeo = new THREE.TorusGeometry(0.018 * S, 0.005 * S, 6, 12);
        const tasselRing = makeMesh('spear_tassel_ring', ringGeo, matBrass);
        tasselRing.position.set(0, ringY, ringZ);
        tasselRing.rotation.y = Math.PI * 0.5;
        animGroup.add(tasselRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, ringY - 0.010 * S, ringZ], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('spear_hunter_tassel', [
            [0, 0, 0], [0.006 * S, -0.065 * S, -0.014 * S], [0.012 * S, -0.132 * S, -0.022 * S]
        ], [0.016 * S, 0.024 * S, 0.008 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    // 11. Standard Sockets & Analytical Physics Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, L.offhandY, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.bladeBaseY + bladeRes.tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}