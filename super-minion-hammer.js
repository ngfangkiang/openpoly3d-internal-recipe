// Asset: super_minion_hammer | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl_chibi MOBA Super Minion Warhammer with sculpted anvil head, recessed cheek crests, rotating energy core & skinned tassel.

export const meta = {
    id: 'super_minion_hammer',
    name: 'Super Minion Hammer',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'hammer', 'warhammer', 'super_minion', 'dwarf_veteran', 'moba', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        faction: { type: 'select', group: 'style', default: 'order_blue', options: ['order_blue', 'chaos_crimson', 'gilded_siege'] },
        shaftLength: { type: 'number', group: 'proportion', default: 0.96, min: 0.76, max: 1.18, step: 0.07 },
        headScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.24, step: 0.08 },
        headStyle: { type: 'select', group: 'structure', default: 'crowned_anvil', options: ['crowned_anvil', 'spiked_ram', 'runic_block'] },
        hasPommelTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Order Siege Maul',
            values: { faction: 'order_blue', shaftLength: 0.96, headScale: 1.0, headStyle: 'crowned_anvil', hasPommelTassel: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Vanguard Crusher',
            values: { faction: 'order_blue', shaftLength: 0.76, headScale: 0.84, headStyle: 'runic_block', hasPommelTassel: false, nightMode: false, scale: 0.9 }
        },
        grand_max: {
            label: 'Titan Lane Breaker',
            values: { faction: 'gilded_siege', shaftLength: 1.18, headScale: 1.24, headStyle: 'crowned_anvil', hasPommelTassel: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Nexus Overcharge Maul',
            values: { faction: 'chaos_crimson', shaftLength: 1.03, headScale: 1.08, headStyle: 'spiked_ram', hasPommelTassel: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Chaos Spiked Ram',
            values: { faction: 'chaos_crimson', shaftLength: 0.89, headScale: 1.16, headStyle: 'spiked_ram', hasPommelTassel: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['super_minion_sentinel', 'minion_tower_shield', 'nexus_power_crystal', 'lane_siege_cannon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeLatheProfile, makeRecessedPanel,
        makeFaceted, makeSkinnedTube, wrapRibbonOnSurface,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const faction = pick(options.faction, ['order_blue', 'chaos_crimson', 'gilded_siege'], 'order_blue');
    const shaftLength = clamp(options.shaftLength, 0.76, 1.18, 0.96);
    const headScale = clamp(options.headScale, 0.80, 1.24, 1.0);
    const headStyle = pick(options.headStyle, ['crowned_anvil', 'spiked_ram', 'runic_block'], 'crowned_anvil');
    const hasPommelTassel = options.hasPommelTassel !== undefined ? Boolean(options.hasPommelTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ faction, shaftLength, headScale, headStyle, hasPommelTassel, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags,
        rarity: faction === 'gilded_siege' ? 'legendary' : 'epic'
    });

    const PALETTES = {
        order_blue: {
            steel: '#B8C6D6', armor: '#2F6FD6', trim: '#D4A24C', core: '#323A46',
            wood: '#7A5230', grip: '#4A3121', tassel: '#2F6FD6', glow: '#00E5FF'
        },
        chaos_crimson: {
            steel: '#9EA8B4', armor: '#B83344', trim: '#C8923E', core: '#2A2D36',
            wood: '#5E3C24', grip: '#3A2422', tassel: '#C93B4B', glow: '#FF4D6D'
        },
        gilded_siege: {
            steel: '#D2DCE6', armor: '#3B66B8', trim: '#E0AE4C', core: '#363C48',
            wood: '#8A5C36', grip: '#5A3A22', tassel: '#D4A24C', glow: '#FFAE38'
        }
    };
    const pal = PALETTES[faction] || PALETTES.order_blue;

    const hs = headScale * S;
    const L = strictLayout({
        S,
        hs,
        gripLen: 0.28 * S,
        rGrip: 0.028 * S,
        shaftTotal: shaftLength * S,
        rShaftBot: 0.025 * S,
        rShaftTop: 0.034 * S,
        headW: 0.25 * hs,
        headH: 0.26 * hs,
        headD: 0.44 * hs,
        faceW: 0.225 * hs,
        faceH: 0.235 * hs,
        faceThickZ: 0.044 * hs,
        rRivet: 0.013 * hs,
        rCore: 0.042 * hs,
        offhandY: 0.34 * S
    });

    const matSteel = makeMat('mat_hammer_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, weathering: roleProfile.weatheringPreset
    });
    const matArmor = makeMat('mat_hammer_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.38, metalness: 0.26, hdrMetalness: 0.52, weathering: 'subtle'
    });
    const matTrim = makeMat('mat_hammer_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matCore = makeMat('mat_hammer_core', 'metal_hardware', {
        color: pal.core, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.80
    });
    const matWood = makeMat('mat_hammer_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood'
    });
    const matGrip = makeMat('mat_hammer_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matTassel = makeMat('mat_hammer_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_hammer_gem', 'emissive_core', {
        color: pal.glow, roughness: 0.10, metalness: 0.12,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.50 : 0.35,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.35,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.faction] || PALETTES.order_blue;
        if (matByName.mat_hammer_steel) matByName.mat_hammer_steel.color.set(p.steel);
        if (matByName.mat_hammer_armor) matByName.mat_hammer_armor.color.set(p.armor);
        if (matByName.mat_hammer_trim) matByName.mat_hammer_trim.color.set(p.trim);
        if (matByName.mat_hammer_core) matByName.mat_hammer_core.color.set(p.core);
        if (matByName.mat_hammer_wood) matByName.mat_hammer_wood.color.set(p.wood);
        if (matByName.mat_hammer_grip) matByName.mat_hammer_grip.color.set(p.grip);
        if (matByName.mat_hammer_tassel) matByName.mat_hammer_tassel.color.set(p.tassel);
        if (matByName.mat_hammer_gem) {
            matByName.mat_hammer_gem.color.set(p.glow);
            setDayEmissive(matByName.mat_hammer_gem, p.glow, 0.35);
            setNightEmissive(matByName.mat_hammer_gem, p.glow, 1.50);
        }
    });

    // 1. Ergonomic Sculpted Grip centered strictly at [0, 0, 0]
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matTrim, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'hammer_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    // Heavy Counterweight Pommel Cap below grip
    const pommelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.056 * S], [0.026 * S, -0.050 * S], [0.048 * S, -0.026 * S],
        [0.050 * S, 0.0], [0.036 * S, 0.022 * S], [0, 0.024 * S]
    ], 12), 0.12);
    const pommelMesh = markNamedPart(makeMesh('hammer_pommel_cap', pommelGeo, matTrim));
    pommelMesh.position.set(0, gripRes.pommelBottomY - 0.010 * S, 0);
    animGroup.add(pommelMesh);
    pommelGeo.dispose();

    // 2. Reinforced Haft / Shaft + Offhand Wrap + Forged Neck Collars
    const shaftY0 = gripRes.topY - 0.015 * S;
    const headCenterY = Math.max(shaftY0 + L.shaftTotal * 0.64, L.shaftTotal - L.headH * 0.36);
    const shaftTopY = headCenterY + L.headH * 0.42;
    const shaftH = shaftTopY - shaftY0;

    const shaftGeo = makeLatheProfile([
        [0, 0],
        [L.rShaftBot, 0.01 * S],
        [L.rShaftBot * 1.06, shaftH * 0.35],
        [L.rShaftTop * 0.94, shaftH * 0.72],
        [L.rShaftTop * 1.12, shaftH * 0.94],
        [L.rShaftTop * 0.90, shaftH],
        [0, shaftH]
    ], 10);
    const shaftMesh = markNamedPart(makeMesh('hammer_shaft_haft', shaftGeo, matWood));
    shaftMesh.position.set(0, shaftY0, 0);
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    // Secondary offhand leather wrap on mid-shaft
    const offY0 = Math.min(L.offhandY - 0.08 * S, headCenterY - L.headH * 0.5 - 0.14 * S);
    const offY1 = offY0 + 0.15 * S;
    const offWrapGeo = wrapRibbonOnSurface(L.rShaftBot * 1.12, offY0, offY1, {
        turns: 4.5, samples: 40, thickness: 0.008 * S, width: 0.024 * S, embed: 0.002 * S, profile: 'strap'
    });
    const offWrapMesh = markNamedPart(makeMesh('hammer_offhand_wrap', offWrapGeo, matGrip));
    animGroup.add(offWrapMesh);
    offWrapGeo.dispose();

    // Lower & Upper Iron Shaft Collars + Asymmetric Forge Tag
    const collarYs = [shaftY0 + 0.026 * S, offY1 + 0.022 * S, headCenterY - L.headH * 0.56];
    for (const [idx, cy] of collarYs.entries()) {
        const rad = idx === 2 ? L.rShaftTop * 1.55 : L.rShaftBot * 1.48;
        const hCol = idx === 2 ? 0.068 * S : 0.036 * S;
        const cGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -hCol * 0.5], [rad * 0.90, -hCol * 0.5], [rad, -hCol * 0.25],
            [rad, hCol * 0.25], [rad * 0.90, hCol * 0.5], [0, hCol * 0.5]
        ], 10), 0.12);
        const cMesh = makeMesh(`shaft_collar_${idx + 1}`, cGeo, idx === 2 ? matTrim : matCore);
        cMesh.position.set(0, cy, 0);
        animGroup.add(cMesh);
        cGeo.dispose();
    }

    // Forged Steel Side Langets bridging upper shaft into hammer head
    const langetH = (headCenterY - offY1) * 0.86;
    const langetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, langetH, 0.044 * S, 0.004 * S, 2, 2.4), 0.12);
    for (const sx of [-1, 1]) {
        const langet = makeMesh(`shaft_langet_${sx > 0 ? 'l' : 'r'}`, langetGeo, matCore);
        langet.position.set(sx * (L.rShaftTop * 0.98), headCenterY - langetH * 0.5 - 0.02 * S, 0);
        animGroup.add(langet);
    }
    langetGeo.dispose();

    // Asymmetric Purity Seal / Forge Clasp on +X upper neck collar
    const sealGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.056 * S, 0.042 * S, 0.008 * S, 2, 2.5), 0.12);
    const sealMesh = markNamedPart(makeMesh('neck_asymmetric_clasp', sealGeo, matTrim));
    sealMesh.position.set(L.rShaftTop * 1.42, headCenterY - L.headH * 0.56, 0.016 * S);
    sealMesh.rotation.z = -0.14;
    animGroup.add(sealMesh);
    sealGeo.dispose();

    // 3. Chunky Hero Warhammer Head (Striking faces along +Z / -Z, cheeks along +X / -X)
    const headGroup = markNamedPart(new THREE.Group());
    headGroup.name = 'hammer_head_assembly';
    headGroup.position.set(0, headCenterY, 0);
    animGroup.add(headGroup);

    // 3a. Dark metallic inner socket core
    const headCoreGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.headW * 0.90, L.headH * 0.92, L.headD * 0.86, 0.026 * hs, 2, 2.5
    ), 0.10);
    const headCore = markNamedPart(makeMesh('hammer_head_core', headCoreGeo, matCore));
    headGroup.add(headCore);
    headCoreGeo.dispose();

    // 3b. Sculpted Beveled Outer Armor Casing (X-extruded profile in Z/Y plane)
    const hz = L.headD * 0.44;
    const hy = L.headH * 0.50;
    const hullGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hz, -hy * 0.72], [-hz * 0.56, -hy], [0, -hy * 1.06], [hz * 0.56, -hy], [hz, -hy * 0.72],
        [hz, hy * 0.72], [hz * 0.56, hy], [0, hy * 1.06], [-hz * 0.56, hy], [-hz, hy * 0.72]
    ], L.headW, 0.018 * hs, { axis: 'x', cornerRadius: 0.016 * hs, bevelSegments: 2 }), 0.15);
    const hullMesh = markNamedPart(makeMesh('hammer_head_hull', hullGeo, matArmor));
    headGroup.add(hullMesh);
    hullGeo.dispose();

    // 3c. Twin Brass Trim Collar Bands wrapping the hammer waist (stepped outward to prevent Z-fighting)
    const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.headW + 0.022 * hs, L.headH + 0.022 * hs, 0.056 * hs, 0.014 * hs, 2, 2.5
    ), 0.14);
    for (const sz of [-1, 1]) {
        const band = makeMesh(`head_trim_band_${sz > 0 ? 'f' : 'b'}`, bandGeo, matTrim);
        band.position.set(0, 0, sz * (L.headD * 0.28));
        headGroup.add(band);
    }
    bandGeo.dispose();

    // 3d. Twin Recessed Side Cheek Bays (+X and -X) + Raised Circular Crest Medallions
    const cheekBayGeoL = bakeConvexEdgeHighlight(makeRecessedPanel(
        0.028 * hs, L.headH * 0.62, L.headD * 0.40, 0.022 * hs, 0.014 * hs, 0.006 * hs, { upAxis: '+x' }
    ), 0.10);
    const cheekBayL = markNamedPart(makeMesh('head_cheek_bay_l', cheekBayGeoL, matSteel));
    cheekBayL.position.set(L.headW * 0.5 + 0.006 * hs, 0, 0);
    headGroup.add(cheekBayL);
    cheekBayGeoL.dispose();

    const cheekBayGeoR = bakeConvexEdgeHighlight(makeRecessedPanel(
        0.028 * hs, L.headH * 0.62, L.headD * 0.40, 0.022 * hs, 0.014 * hs, 0.006 * hs, { upAxis: '-x' }
    ), 0.10);
    const cheekBayR = markNamedPart(makeMesh('head_cheek_bay_r', cheekBayGeoR, matSteel));
    cheekBayR.position.set(-(L.headW * 0.5 + 0.006 * hs), 0, 0);
    headGroup.add(cheekBayR);
    cheekBayGeoR.dispose();

    // Raised circular cheek medallion hosts for crisp faction decals (unobstructed outer face)
    const crestMat = makeCanvasDecal('mat_minion_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        // Stylized Super Minion shield + star emblem
        ctx2d.fillStyle = pal.glow;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.18);
        ctx2d.lineTo(w * 0.72, h * 0.42);
        ctx2d.lineTo(w * 0.62, h * 0.80);
        ctx2d.lineTo(w * 0.5, h * 0.68);
        ctx2d.lineTo(w * 0.38, h * 0.80);
        ctx2d.lineTo(w * 0.28, h * 0.42);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = pal.trim;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.48, w * 0.10, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.26, clipCircle: true });

    const rMedallion = 0.056 * hs;
    const medGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * hs, rMedallion * 2, rMedallion * 2, 0.008 * hs, 2, 2.4), 0.12);
    for (const sx of [-1, 1]) {
        const med = makeMesh(`head_cheek_medallion_${sx > 0 ? 'l' : 'r'}`, medGeo, matTrim);
        med.position.set(sx * (L.headW * 0.5 + 0.016 * hs), 0, 0);
        headGroup.add(med);
        mountSurfaceDecal(`head_crest_decal_${sx > 0 ? 'l' : 'r'}`, med, crestMat, [rMedallion * 1.72, rMedallion * 1.72], {
            face: sx > 0 ? '+x' : '-x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: headGroup
        });
    }
    medGeo.dispose();

    // 3e. Twin Heavy Striking Anvil Faces (+Z front & -Z rear) + Chunky Rivets
    const faceBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.faceW, L.faceH, L.faceThickZ, 0.016 * hs, 2, 2.45
    ), 0.16);
    const faceCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.faceW * 0.78, L.faceH * 0.78, L.faceThickZ * 0.58, 0.012 * hs, 2, 2.4
    ), 0.16);
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

    for (const sz of [-1, 1]) {
        const tag = sz > 0 ? 'f' : 'b';
        const zBase = sz * (L.headD * 0.44 + L.faceThickZ * 0.42);
        const fBase = markNamedPart(makeMesh(`hammer_strike_base_${tag}`, faceBaseGeo, matSteel));
        fBase.position.set(0, 0, zBase);
        headGroup.add(fBase);

        const fCap = makeMesh(`hammer_strike_cap_${tag}`, faceCapGeo, matSteel);
        fCap.position.set(0, 0, zBase + sz * (L.faceThickZ * 0.58));
        headGroup.add(fCap);

        // 4 chunky corner rivets per side of the striking bezel
        for (const sx of [-1, 1]) {
            for (const sy of [-1, 1]) {
                const riv = makeMesh(`strike_rivet_${tag}_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matTrim);
                riv.position.set(sx * (L.faceW * 0.44), sy * (L.faceH * 0.40), zBase);
                headGroup.add(riv);
            }
        }
    }
    faceBaseGeo.dispose();
    faceCapGeo.dispose();

    // 4. Structure Variations (`headStyle`: crowned_anvil | spiked_ram | runic_block)
    let crownTopLocalY = L.headH * 0.56;

    if (headStyle === 'crowned_anvil') {
        const crownGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.12 * hs, 0], [-0.14 * hs, 0.068 * hs], [-0.075 * hs, 0.044 * hs],
            [0, 0.125 * hs], [0.075 * hs, 0.044 * hs], [0.14 * hs, 0.068 * hs], [0.12 * hs, 0]
        ], L.headW * 0.54, 0.012 * hs, { axis: 'x', cornerRadius: 0.008 * hs, bevelSegments: 2 }), 0.16);
        const crownMesh = markNamedPart(makeMesh('hammer_minion_crown', crownGeo, matTrim));
        crownMesh.position.set(0, L.headH * 0.48, 0);
        headGroup.add(crownMesh);
        crownGeo.dispose();

        // Twin swept brass brow flanges flanking the crown
        const wingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headW * 0.92, 0.036 * hs, 0.088 * hs, 0.010 * hs, 2, 2.5), 0.14);
        for (const sz of [-1, 1]) {
            const wing = makeMesh(`crown_flange_${sz > 0 ? 'f' : 'b'}`, wingGeo, matArmor);
            wing.position.set(0, L.headH * 0.50, sz * (L.headD * 0.25));
            wing.rotation.x = sz * 0.22;
            headGroup.add(wing);
        }
        wingGeo.dispose();
        crownTopLocalY = L.headH * 0.48 + 0.135 * hs;
    } else if (headStyle === 'spiked_ram') {
        // 4 chunky faceted siege spikes on both +Z and -Z striking faces
        const spikeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.028 * hs, 0.078 * hs, 6)), 0.16);
        for (const sz of [-1, 1]) {
            const tag = sz > 0 ? 'f' : 'b';
            const zSpike = sz * (L.headD * 0.44 + L.faceThickZ * 1.12);
            for (const sx of [-1, 1]) {
                for (const sy of [-1, 1]) {
                    const spk = makeMesh(`ram_spike_${tag}_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, spikeGeo, matSteel);
                    spk.position.set(sx * (L.faceW * 0.26), sy * (L.faceH * 0.26), zSpike);
                    spk.rotation.x = sz * (Math.PI * 0.5);
                    headGroup.add(spk);
                }
            }
        }
        spikeGeo.dispose();

        // Heavy sloped top ram crest
        const ramTopGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.14 * hs, 0], [-0.11 * hs, 0.064 * hs], [0, 0.095 * hs], [0.11 * hs, 0.064 * hs], [0.14 * hs, 0]
        ], L.headW * 0.68, 0.014 * hs, { axis: 'x', cornerRadius: 0.010 * hs, bevelSegments: 2 }), 0.15);
        const ramTop = markNamedPart(makeMesh('hammer_ram_crest', ramTopGeo, matCore));
        ramTop.position.set(0, L.headH * 0.48, 0);
        headGroup.add(ramTop);
        ramTopGeo.dispose();
        crownTopLocalY = L.headH * 0.48 + 0.105 * hs;
    } else {
        // runic_block: reinforced top anvil cap + glowing recessed rune bars along top shoulders
        const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headW * 0.84, 0.054 * hs, L.headD * 0.72, 0.014 * hs, 2, 2.5), 0.14);
        const topCap = markNamedPart(makeMesh('hammer_runic_cap', capGeo, matTrim));
        topCap.position.set(0, L.headH * 0.50, 0);
        headGroup.add(topCap);
        capGeo.dispose();

        const runeBarGeo = makeRoundedBox(0.018 * hs, 0.022 * hs, L.headD * 0.36, 0.005 * hs, 2, 2.4);
        for (const sx of [-1, 1]) {
            const rBar = makeMesh(`head_rune_bar_${sx > 0 ? 'l' : 'r'}`, runeBarGeo, matGem, false);
            rBar.position.set(sx * (L.headW * 0.42), L.headH * 0.46, 0);
            headGroup.add(rBar);
        }
        runeBarGeo.dispose();
        crownTopLocalY = L.headH * 0.50 + 0.038 * hs;
    }

    rivetGeo.dispose();

    // 5. Rotating Energy Core (`core_pivot`) nestled above crown / housing with twin guard ribs
    const coreLocalY = headCenterY + crownTopLocalY + L.rCore * 0.72;
    const cageRingGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rCore * 1.32, 0.008 * hs, 8, 18), 0.12);
    const cageRing = makeMesh('core_guard_ring', cageRingGeo, matTrim);
    cageRing.position.set(0, coreLocalY, 0);
    animGroup.add(cageRing);
    cageRingGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, coreLocalY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)), 0.16);
    corePivot.add(makeMesh('hammer_nexus_core', gemGeo, matGem, false));
    gemGeo.dispose();

    // 6. Optional Pommel Ring & 3-Bone Skinned Tassel
    if (hasPommelTassel) {
        const pommelRingY = gripRes.pommelBottomY - 0.068 * S;
        const ringGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 6, 12);
        const pommelRing = makeMesh('hammer_pommel_ring', ringGeo, matTrim);
        pommelRing.position.set(0, pommelRingY, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, pommelRingY - 0.010 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('hammer_tassel', [
            [0, 0, 0], [0.008 * S, -0.068 * S, -0.010 * S], [0.015 * S, -0.140 * S, -0.016 * S]
        ], [0.016 * S, 0.026 * S, 0.009 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    // 7. Standard Hardware Sockets & Analytical Colliders
    const tipFxY = coreLocalY + L.rCore * 1.45;
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, (offY0 + offY1) * 0.5, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, tipFxY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });

    addAutoCollider([gripRes.group, shaftMesh], { name: 'col_hammer_shaft', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });
    addAutoCollider(headGroup, { name: 'col_hammer_head', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}