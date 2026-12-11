// Asset: wizard_king_staff | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Chunky royal arcane staff with vaulted crescent-crown cradle, volumetric energy core,
// counter-rotating astrolabe rings, sculpted leather grips, and skinned velvet tassel.

export const meta = {
    id: 'wizard_king_staff',
    name: 'Wizard King Staff',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'staff', 'wizard', 'king', 'mage', 'arcane', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        staffLength: { type: 'number', group: 'proportion', default: 1.75, min: 1.45, max: 2.05, step: 0.1 },
        crownWidth: { type: 'number', group: 'proportion', default: 0.44, min: 0.34, max: 0.56, step: 0.04 },
        hasOrbitalRings: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Sovereign Archmage', values: { rarity: 'legendary', accentColor: '', staffLength: 1.75, crownWidth: 0.44, hasOrbitalRings: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Royal Scepter', values: { rarity: 'rare', accentColor: '', staffLength: 1.45, crownWidth: 0.34, hasOrbitalRings: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand High-King Staff', values: { rarity: 'legendary', accentColor: '', staffLength: 2.05, crownWidth: 0.56, hasOrbitalRings: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Astral Night Sovereign', values: { rarity: 'epic', accentColor: '#00E5FF', staffLength: 1.80, crownWidth: 0.46, hasOrbitalRings: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sunfire Crown Staff', values: { rarity: 'epic', accentColor: '#FF9E2C', staffLength: 1.65, crownWidth: 0.52, hasOrbitalRings: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['archmage_wizard_king', 'arcane_spellbook_tome', 'royal_wizard_hat', 'arcane_mana_potion'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeGroup, makeOffsetGroup, makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip, wrapRibbonOnSurface,
        makeLatheProfile, makeBeveledExtrude, makeRoundedBox, makeDiamondBlade,
        makeFaceted, makeSkinnedTube, makeVolumetricShellPair,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const staffLength = clamp(options.staffLength, 1.45, 2.05, 1.75);
    const crownWidth = clamp(options.crownWidth, 0.34, 0.56, 0.44);
    const hasOrbitalRings = options.hasOrbitalRings !== undefined ? Boolean(options.hasOrbitalRings) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, staffLength, crownWidth, hasOrbitalRings, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { wood: '#6E4A2E', gold: '#B8C4D0', iron: '#343B46', grip: '#4A3222', cloth: '#2F6FD6', glow: '#2F81F7' },
        epic: { wood: '#4E3548', gold: '#C8A662', iron: '#2A2538', grip: '#3A2636', cloth: '#6D3FA8', glow: '#B36BFF' },
        legendary: { wood: '#6A4226', gold: '#D4A24C', iron: '#2E3440', grip: '#5A3A22', cloth: '#B82E42', glow: '#00E5FF' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const staffLen = staffLength * S;
    const crownW = crownWidth * S;
    const crownH = staffLen * 0.32;
    const collarY = staffLen * 0.24;
    const botY = -staffLen * 0.44;
    const coreY = collarY + 0.08 * S + crownH * 0.42;
    const rRingOuter = Math.min(crownW * 0.32, crownH * 0.23);

    const L = strictLayout({
        S,
        staffLen,
        gripLen: 0.26 * S,
        rGrip: 0.025 * S,
        rShaft: 0.023 * S,
        botY,
        offhandY: Math.max(botY + 0.24 * S, -0.32 * S),
        collarY,
        collarW: Math.max(crownW * 0.62, 0.24 * S),
        collarThickX: 0.068 * S,
        medallionThickX: 0.076 * S,
        medallionSize: 0.105 * S,
        crownW,
        crownH,
        crownThickX: 0.056 * S,
        coreY,
        rCore: Math.min(crownW * 0.145, 0.068 * S),
        rRingOuter,
        rRingInner: rRingOuter * 0.72,
        topY: collarY + crownH,
        hasOrbitalRings: hasOrbitalRings ? 1 : 0
    });

    const matWood = makeMat('mat_staff_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood', weathering: roleProfile.weatheringPreset
    });
    const matGold = makeMat('mat_staff_gold', 'metal_hardware', {
        color: pal.gold, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_staff_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82
    });
    const matGrip = makeMat('mat_staff_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matCloth = makeMat('mat_staff_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matCrystal = makeMat('mat_staff_crystal', 'emissive_core', {
        color: glowHex, roughness: 0.08, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matHalo = makeMat('mat_staff_halo', 'glass_clear', {
        color: glowHex, roughness: 0.10, metalness: 0.04,
        transparent: true, opacity: 0.26, depthWrite: false, side: THREE.FrontSide,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.95 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    registerMaterialEffect(matCrystal, { pulseHz: 1.4, pulseAmpRange: [0.85, 1.35] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_staff_wood) matByName.mat_staff_wood.color.set(p.wood);
        if (matByName.mat_staff_gold) matByName.mat_staff_gold.color.set(p.gold);
        if (matByName.mat_staff_iron) matByName.mat_staff_iron.color.set(p.iron);
        if (matByName.mat_staff_grip) matByName.mat_staff_grip.color.set(p.grip);
        if (matByName.mat_staff_cloth) matByName.mat_staff_cloth.color.set(p.cloth);
        if (matByName.mat_staff_crystal) {
            matByName.mat_staff_crystal.color.set(g);
            setDayEmissive(matByName.mat_staff_crystal, g, 0.35);
            setNightEmissive(matByName.mat_staff_crystal, g, 1.45);
        }
        if (matByName.mat_staff_halo) {
            matByName.mat_staff_halo.color.set(g);
            setDayEmissive(matByName.mat_staff_halo, g, 0.25);
            setNightEmissive(matByName.mat_staff_halo, g, 0.95);
        }
    });

    // 1. Primary Ergonomic Grip centered at [0, 0, 0]
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matGold, gem: matCrystal }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'staff_primary_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    // 2. Sculpted Upper & Lower Timber Shafts + Ferrule Counterweight
    const upperShaftStart = gripRes.topY - 0.02 * S;
    const upperShaftEnd = L.collarY + 0.025 * S;
    const upperShaftMid = (upperShaftStart + upperShaftEnd) * 0.5;
    const upperShaftGeo = makeLatheProfile([
        [0, upperShaftStart],
        [L.rShaft * 1.06, upperShaftStart],
        [L.rShaft * 0.94, upperShaftStart + 0.04 * S],
        [L.rShaft * 1.12, upperShaftMid],
        [L.rShaft * 0.98, upperShaftEnd - 0.06 * S],
        [L.rShaft * 1.38, upperShaftEnd - 0.02 * S],
        [L.rShaft * 1.46, upperShaftEnd],
        [0, upperShaftEnd]
    ], 14);
    const upperShaft = markNamedPart(makeMesh('staff_upper_shaft', upperShaftGeo, matWood));
    animGroup.add(upperShaft);
    upperShaftGeo.dispose();

    const upperBandGeo = makeLatheProfile([
        [0, upperShaftMid - 0.022 * S],
        [L.rShaft * 1.34, upperShaftMid - 0.018 * S],
        [L.rShaft * 1.48, upperShaftMid],
        [L.rShaft * 1.34, upperShaftMid + 0.018 * S],
        [0, upperShaftMid + 0.022 * S]
    ], 14);
    animGroup.add(makeMesh('staff_upper_band', upperBandGeo, matGold));
    upperBandGeo.dispose();

    const lowerShaftTop = gripRes.pommelBottomY + 0.025 * S;
    const lowerShaftBot = L.botY + 0.135 * S;
    const lowerShaftGeo = makeLatheProfile([
        [0, lowerShaftBot],
        [L.rShaft * 1.18, lowerShaftBot],
        [L.rShaft * 0.96, lowerShaftBot + 0.05 * S],
        [L.rShaft * 1.02, L.offhandY],
        [L.rShaft * 0.96, lowerShaftTop - 0.05 * S],
        [L.rShaft * 1.12, lowerShaftTop],
        [0, lowerShaftTop]
    ], 14);
    const lowerShaft = markNamedPart(makeMesh('staff_lower_shaft', lowerShaftGeo, matWood));
    animGroup.add(lowerShaft);
    lowerShaftGeo.dispose();

    const offhandWrapGeo = wrapRibbonOnSurface(L.rShaft * 1.04, L.offhandY - 0.085 * S, L.offhandY + 0.085 * S, {
        turns: 5, samples: 44, thickness: 0.006 * S, width: 0.024 * S, embed: 0.002 * S, profile: 'strap'
    });
    animGroup.add(markNamedPart(makeMesh('staff_offhand_wrap', offhandWrapGeo, matGrip)));
    offhandWrapGeo.dispose();

    const offhandRingGeo = makeLatheProfile([
        [0, -0.014 * S], [L.rShaft * 1.32, -0.010 * S], [L.rShaft * 1.42, 0],
        [L.rShaft * 1.32, 0.010 * S], [0, 0.014 * S]
    ], 12);
    for (const [idx, yPos] of [L.offhandY - 0.092 * S, L.offhandY + 0.092 * S].entries()) {
        const ring = makeMesh(`staff_offhand_collar_${idx}`, offhandRingGeo, matGold);
        ring.position.set(0, yPos, 0);
        animGroup.add(ring);
    }
    offhandRingGeo.dispose();

    // Weighted Royal Ferrule / Pommel Counterweight
    const ferruleGeo = makeLatheProfile([
        [0, L.botY],
        [0.012 * S, L.botY + 0.022 * S],
        [0.044 * S, L.botY + 0.068 * S],
        [0.032 * S, L.botY + 0.115 * S],
        [0.040 * S, L.botY + 0.145 * S],
        [0, L.botY + 0.155 * S]
    ], 14);
    animGroup.add(markNamedPart(makeMesh('staff_pommel_ferrule', ferruleGeo, matGold)));
    ferruleGeo.dispose();

    const pommelFinGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.016 * S, 0.024 * S], [0.056 * S, 0.065 * S],
        [0.046 * S, 0.118 * S], [0.020 * S, 0.132 * S]
    ], 0.014 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.14);
    for (let i = 0; i < 4; i++) {
        const fin = makeMesh(`staff_pommel_fin_${i}`, pommelFinGeo, matIron);
        fin.position.set(0, L.botY, 0);
        fin.rotation.y = i * Math.PI * 0.5;
        animGroup.add(fin);
    }
    pommelFinGeo.dispose();

    const pommelGemRaw = new THREE.OctahedronGeometry(0.020 * S, 0);
    pommelGemRaw.scale(0.85, 1.35, 0.85);
    const pommelGemGeo = bakeConvexEdgeHighlight(makeFaceted(pommelGemRaw));
    const pommelGem = makeMesh('staff_pommel_gem', pommelGemGeo, matCrystal, false);
    pommelGem.position.set(0, L.botY + 0.006 * S, 0);
    animGroup.add(pommelGem);
    pommelGemGeo.dispose();

    // 3. Royal Mantle / Collar & Arcane Medallion
    const crownGroup = markNamedPart(makeGroup('staff_crown_assembly'));
    animGroup.add(crownGroup);

    const hwCol = L.collarW * 0.5;
    const collarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hwCol, 0.032 * S], [-hwCol * 0.64, -0.024 * S], [0, -0.042 * S],
        [hwCol * 0.64, -0.024 * S], [hwCol, 0.032 * S], [hwCol * 0.86, 0.066 * S],
        [hwCol * 0.32, 0.048 * S], [0, 0.072 * S], [-hwCol * 0.32, 0.048 * S], [-hwCol * 0.86, 0.066 * S]
    ], L.collarThickX, 0.011 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.15);
    const collarMesh = markNamedPart(makeMesh('staff_royal_collar', collarGeo, matGold));
    collarMesh.position.set(0, L.collarY + 0.025 * S, 0);
    crownGroup.add(collarMesh);
    collarGeo.dispose();

    const medallionGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.medallionThickX, L.medallionSize, L.medallionSize, 0.016 * S, 2, 2.5
    ), 0.12);
    const medallionMesh = markNamedPart(makeMesh('staff_royal_medallion', medallionGeo, matIron));
    medallionMesh.position.set(0, L.collarY + 0.056 * S, 0);
    crownGroup.add(medallionMesh);
    medallionGeo.dispose();

    const crestDecalMat = makeCanvasDecal('mat_staff_crest_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.iron;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.gold;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.gold;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.24, h * 0.66);
        ctx2d.lineTo(w * 0.30, h * 0.36);
        ctx2d.lineTo(w * 0.42, h * 0.50);
        ctx2d.lineTo(w * 0.50, h * 0.26);
        ctx2d.lineTo(w * 0.58, h * 0.50);
        ctx2d.lineTo(w * 0.70, h * 0.36);
        ctx2d.lineTo(w * 0.76, h * 0.66);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.74, w * 0.075, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.32 });

    const decalDiam = L.medallionSize * 0.76;
    mountSurfaceDecal('staff_crest_l', medallionMesh, crestDecalMat, [decalDiam, decalDiam], {
        face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: crownGroup
    });
    mountSurfaceDecal('staff_crest_r', medallionMesh, crestDecalMat, [decalDiam, decalDiam], {
        face: '-x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: crownGroup
    });

    // 4. Swept Royal Crown Prongs & Buttress Ribs (Open Negative-Space Cradle)
    const hwCrown = L.crownW * 0.5;
    const cradleBaseY = L.collarY + 0.055 * S;
    const cradleH = L.crownH * 0.76;
    const prongPts = [
        [hwCol * 0.44, 0],
        [hwCrown * 0.88, cradleH * 0.24],
        [hwCrown, cradleH * 0.54],
        [hwCrown * 0.76, cradleH * 0.84],
        [hwCrown * 0.36, cradleH],
        [hwCrown * 0.22, cradleH * 0.90],
        [hwCrown * 0.54, cradleH * 0.72],
        [hwCrown * 0.70, cradleH * 0.48],
        [hwCrown * 0.56, cradleH * 0.22],
        [hwCol * 0.16, 0.012 * S]
    ];
    const prongGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(prongPts, L.crownThickX, 0.011 * S, {
        axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2
    }), 0.15);

    const buttressPts = [
        [hwCrown * 0.86, cradleH * 0.28],
        [hwCrown * 1.10, cradleH * 0.46],
        [hwCrown * 1.06, cradleH * 0.66],
        [hwCrown * 0.84, cradleH * 0.76],
        [hwCrown * 0.76, cradleH * 0.52]
    ];
    const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(buttressPts, L.crownThickX * 0.68, 0.008 * S, {
        axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
    }), 0.14);

    const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
    for (const [idx, sgn] of [-1, 1].entries()) {
        const prong = markNamedPart(makeMesh(`staff_crown_prong_${idx === 0 ? 'b' : 'f'}`, prongGeo, matGold));
        prong.position.set(0, cradleBaseY, 0);
        if (sgn < 0) prong.rotation.y = Math.PI;
        crownGroup.add(prong);

        const rib = makeMesh(`staff_crown_buttress_${idx === 0 ? 'b' : 'f'}`, buttressGeo, matIron);
        rib.position.set(0, cradleBaseY, 0);
        if (sgn < 0) rib.rotation.y = Math.PI;
        crownGroup.add(rib);

        for (const sx of [-1, 1]) {
            const riv = makeMesh(`staff_collar_rivet_${sx > 0 ? 'l' : 'r'}_${idx}`, rivetGeo, matIron);
            riv.position.set(sx * (L.collarThickX * 0.50), L.collarY + 0.036 * S, sgn * (hwCol * 0.64));
            crownGroup.add(riv);

            const prongRiv = makeMesh(`staff_prong_rivet_${sx > 0 ? 'l' : 'r'}_${idx}`, rivetGeo, matGold);
            prongRiv.position.set(sx * (L.crownThickX * 0.48), cradleBaseY + cradleH * 0.52, sgn * (hwCrown * 0.86));
            crownGroup.add(prongRiv);
        }
    }
    prongGeo.dispose();
    buttressGeo.dispose();
    rivetGeo.dispose();

    // 5. Sovereign Crown Tiara & Faceted Finial Spire
    const tiaraY = cradleBaseY + cradleH - 0.022 * S;
    const hwTiara = Math.max(hwCrown * 0.44, 0.088 * S);
    const tiaraGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hwTiara, 0], [hwTiara, 0],
        [hwTiara * 1.14, 0.068 * S], [hwTiara * 0.56, 0.036 * S],
        [0, 0.086 * S], [-hwTiara * 0.56, 0.036 * S], [-hwTiara * 1.14, 0.068 * S]
    ], L.crownThickX * 0.88, 0.009 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.16);
    const tiaraMesh = markNamedPart(makeMesh('staff_sovereign_tiara', tiaraGeo, matGold));
    tiaraMesh.position.set(0, tiaraY, 0);
    crownGroup.add(tiaraMesh);
    tiaraGeo.dispose();

    const spireLen = Math.max(L.topY - (tiaraY + 0.065 * S), 0.11 * S);
    const spireGeo = bakeConvexEdgeHighlight(makeDiamondBlade(spireLen, 0.044 * S, 0.056 * S, 0.032 * S, 0.36), 0.16);
    const spireMesh = markNamedPart(makeMesh('staff_crown_spire', spireGeo, matGold));
    spireMesh.position.set(0, tiaraY + 0.065 * S, 0);
    crownGroup.add(spireMesh);
    spireGeo.dispose();

    const pearlGeo = new THREE.SphereGeometry(0.015 * S, 8, 6);
    for (const [i, pz] of [-hwTiara * 1.06, 0, hwTiara * 1.06].entries()) {
        const pearl = makeMesh(`staff_tiara_gem_${i}`, pearlGeo, matCrystal, false);
        pearl.position.set(0, tiaraY + (i === 1 ? 0.082 * S : 0.068 * S), pz);
        crownGroup.add(pearl);
    }
    pearlGeo.dispose();

    // 6. Floating Arcane Core Crystal (`core_pivot`)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 20, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 1.2 }
    }));
    const rawCore = new THREE.OctahedronGeometry(L.rCore, 0);
    rawCore.scale(0.84, 1.52, 0.84);
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(rawCore), 0.16);
    const coreShells = makeVolumetricShellPair('staff_arcane_core', coreGeo, matCrystal, matHalo, {
        coreScale: 0.74, gltfSafeOpaqueCore: true
    });
    coreShells.coreMesh.userData.allowFloat = true;
    coreShells.haloMesh.userData.allowFloat = true;
    corePivot.add(coreShells.group);
    coreGeo.dispose();

    // 7. Counter-Rotating Astrolabe Rings (Toggled by `hasOrbitalRings`)
    if (hasOrbitalRings) {
        const ring1Pivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.coreY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ring1Offset = makeOffsetGroup(ring1Pivot, 'ring_1_offset', { rot: [0.34, 0, 0.22] });
        const outerRingGeo = new THREE.TorusGeometry(L.rRingOuter, 0.010 * S, 8, 28);
        const outerRingMesh = makeMesh('staff_astrolabe_outer', outerRingGeo, matGold);
        outerRingMesh.userData.allowFloat = true;
        ring1Offset.add(outerRingMesh);
        outerRingGeo.dispose();

        const studGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.024 * S, 0.024 * S, 0.005 * S, 2, 2.4));
        for (let i = 0; i < 4; i++) {
            const ang = i * Math.PI * 0.5;
            const stud = makeMesh(`staff_outer_stud_${i}`, studGeo, matIron);
            stud.position.set(Math.cos(ang) * L.rRingOuter, Math.sin(ang) * L.rRingOuter, 0);
            stud.userData.allowFloat = true;
            ring1Offset.add(stud);
        }
        studGeo.dispose();

        const ring2Pivot = markNamedPart(mountPivotAtLocal('ring_2_pivot', animGroup, [0, L.coreY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: -22, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ring2Offset = makeOffsetGroup(ring2Pivot, 'ring_2_offset', { rot: [-0.42, 0, -0.28] });
        const innerRingGeo = new THREE.TorusGeometry(L.rRingInner, 0.008 * S, 8, 24);
        const innerRingMesh = makeMesh('staff_astrolabe_inner', innerRingGeo, matGold);
        innerRingMesh.userData.allowFloat = true;
        ring2Offset.add(innerRingMesh);
        innerRingGeo.dispose();

        const pipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)));
        for (let i = 0; i < 4; i++) {
            const ang = i * Math.PI * 0.5 + Math.PI * 0.25;
            const pip = makeMesh(`staff_inner_pip_${i}`, pipGeo, matCrystal, false);
            pip.position.set(Math.cos(ang) * L.rRingInner, Math.sin(ang) * L.rRingInner, 0);
            pip.userData.allowFloat = true;
            ring2Offset.add(pip);
        }
        pipGeo.dispose();
    }

    // 8. Asymmetric Royal Velvet Tassel (Skinned Cloth Chain under +Z Collar Shoulder)
    const tasselMountZ = hwCol * 0.58;
    const tasselMountY = L.collarY - 0.006 * S;
    const ringGeo = new THREE.TorusGeometry(0.019 * S, 0.0055 * S, 6, 12);
    const tasselRing = makeMesh('staff_tassel_ring', ringGeo, matGold);
    tasselRing.position.set(0, tasselMountY, tasselMountZ);
    tasselRing.rotation.y = Math.PI * 0.5;
    crownGroup.add(tasselRing);
    ringGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, tasselMountY - 0.008 * S, tasselMountZ], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
    }));
    const tassel = makeSkinnedTube('staff_royal_tassel', [
        [0, 0, 0], [0.006 * S, -0.072 * S, 0.012 * S], [0.010 * S, -0.148 * S, 0.018 * S]
    ], [0.015 * S, 0.025 * S, 0.010 * S], matCloth, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
    });
    for (const b of tassel.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    // 9. Sockets & Analytical Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, L.offhandY, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, tiaraY + 0.065 * S + spireLen, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });

    addAutoCollider([upperShaft, lowerShaft, gripRes.group], { name: 'col_staff_shaft', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });
    addAutoCollider(crownGroup, { name: 'col_staff_crown', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}