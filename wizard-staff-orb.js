// Asset: wizard_staff_orb | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon (arcane_staff / mage_chibi) | Rig: handheld_showcase
// Grip-centered two-handed wizard staff with sculpted cradle, volumetric orb core, astrolabe rings & skinned ribbon.

export const meta = {
    id: 'wizard_staff_orb',
    name: 'Wizard Staff Orb',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'staff', 'wizard', 'mage', 'orb', 'arcane', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        staffLength: { type: 'number', group: 'proportion', default: 1.72, min: 1.48, max: 1.96, step: 0.08 },
        orbSize: { type: 'number', group: 'proportion', default: 0.14, min: 0.11, max: 0.175, step: 0.015 },
        hasOrbitRings: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Archmage Astral Staff', values: { rarity: 'legendary', accentColor: '', staffLength: 1.72, orbSize: 0.14, hasOrbitRings: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Apprentice Focus Staff', values: { rarity: 'rare', accentColor: '', staffLength: 1.48, orbSize: 0.11, hasOrbitRings: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand Sovereign Staff', values: { rarity: 'legendary', accentColor: '', staffLength: 1.96, orbSize: 0.175, hasOrbitRings: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Midnight Starweaver', values: { rarity: 'epic', accentColor: '#00E5FF', staffLength: 1.76, orbSize: 0.15, hasOrbitRings: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Crimson Relic Staff', values: { rarity: 'epic', accentColor: '#FF3B6B', staffLength: 1.64, orbSize: 0.16, hasOrbitRings: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['arcane_mage_chibi', 'spellbook_grimoire', 'mana_crystal_potion', 'arcane_rune_circle'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, makeOffsetGroup,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeLatheProfile, makeBeveledExtrude, makeRoundedBox, makeTaperedTube,
        makeFaceted, makeSkinnedTube, makeVolumetricShellPair,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const staffLength = clamp(options.staffLength, 1.48, 1.96, 1.72);
    const orbSize = clamp(options.orbSize, 0.11, 0.175, 0.14);
    const hasOrbitRings = options.hasOrbitRings !== undefined ? Boolean(options.hasOrbitRings) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, staffLength, orbSize, hasOrbitRings, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { wood: '#7C5332', brass: '#B8C4D0', iron: '#3A414A', grip: '#4E3422', ribbon: '#2F6FD6', glow: '#00E5FF', halo: '#8FD3F4' },
        epic: { wood: '#5A3A30', brass: '#C79B58', iron: '#2E2A3D', grip: '#3C2838', ribbon: '#8C3FD6', glow: '#A371F7', halo: '#D2A8FF' },
        legendary: { wood: '#6E4726', brass: '#D4A24C', iron: '#343A46', grip: '#5A3A22', ribbon: '#C93B4B', glow: '#00E5FF', halo: '#8FD3F4' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const totalH = staffLength * S;
    const rOrb = orbSize * S;
    const headSpan = Math.max(totalH * 0.29, rOrb * 3.15);
    const lowerLen = (totalH - headSpan) * 0.56;
    const upperShaftLen = (totalH - headSpan) * 0.44;
    const collarY = upperShaftLen;
    const cradleBaseY = collarY + 0.085 * S;
    const orbCenterY = cradleBaseY + rOrb * 1.42;
    const crownTopY = orbCenterY + rOrb * 1.48;

    const L = strictLayout({
        S,
        totalH,
        rOrb,
        gripLen: 0.25 * S,
        rGrip: 0.025 * S,
        rShaftBot: 0.020 * S,
        rShaftMid: 0.024 * S,
        rShaftTop: 0.032 * S,
        lowerLen,
        bottomY: -lowerLen,
        collarY,
        cradleBaseY,
        orbCenterY,
        crownTopY,
        rMedallion: 0.044 * S,
        rRingInner: rOrb * 1.38,
        rRingOuter: rOrb * 1.68,
        hasOrbitRings
    });

    const matWood = makeMat('mat_staff_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood', weathering: roleProfile.weatheringPreset
    });
    const matBrass = makeMat('mat_staff_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_staff_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84
    });
    const matGrip = makeMat('mat_staff_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matRibbon = makeMat('mat_staff_ribbon', 'cloth_accent', {
        color: pal.ribbon, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matOrbCore = makeMat('mat_staff_orb_core', 'emissive_core', {
        color: glowHex, roughness: 0.08, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.48,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.48,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matOrbHalo = makeMat('mat_staff_orb_halo', 'glass_clear', {
        color: pal.halo, roughness: 0.08, metalness: 0.10,
        transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.45 : 0.12,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.45,
        nightUseAccent: true, transparentLayer: 'outer'
    });

    registerMaterialEffect(matOrbCore, { pulseHz: 1.4, pulseAmpRange: [0.85, 1.35] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_staff_wood) matByName.mat_staff_wood.color.set(p.wood);
        if (matByName.mat_staff_brass) matByName.mat_staff_brass.color.set(p.brass);
        if (matByName.mat_staff_iron) matByName.mat_staff_iron.color.set(p.iron);
        if (matByName.mat_staff_grip) matByName.mat_staff_grip.color.set(p.grip);
        if (matByName.mat_staff_ribbon) matByName.mat_staff_ribbon.color.set(p.ribbon);
        if (matByName.mat_staff_orb_core) {
            matByName.mat_staff_orb_core.color.set(g);
            setDayEmissive(matByName.mat_staff_orb_core, g, 0.48);
            setNightEmissive(matByName.mat_staff_orb_core, g, 1.55);
        }
        if (matByName.mat_staff_orb_halo) {
            matByName.mat_staff_orb_halo.color.set(p.halo);
            setDayEmissive(matByName.mat_staff_orb_halo, g, 0.12);
            setNightEmissive(matByName.mat_staff_orb_halo, g, 0.45);
        }
    });

    // 1. Sculpted ergonomic grip centered strictly at [0, 0, 0]
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matBrass, gem: matOrbCore }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'staff_grip_group'
    });
    animGroup.add(markNamedPart(gripRes.group));

    // 2. Lower hardwood shaft, sculpted mid-node rings, and flared brass butt ferrule
    const lowerTopY = gripRes.pommelBottomY + 0.032 * S;
    const ferruleTopY = L.bottomY + 0.14 * S;
    const offhandY = -L.lowerLen * 0.42;
    const lowerShaftGeo = makeLatheProfile([
        [0, ferruleTopY - 0.02 * S],
        [L.rShaftBot * 0.96, ferruleTopY - 0.02 * S],
        [L.rShaftBot * 1.04, ferruleTopY + 0.08 * S],
        [L.rShaftMid * 0.94, offhandY - 0.08 * S],
        [L.rShaftMid * 1.14, offhandY],
        [L.rShaftMid * 0.96, offhandY + 0.08 * S],
        [L.rShaftMid * 1.06, lowerTopY - 0.04 * S],
        [L.rShaftMid * 0.92, lowerTopY],
        [0, lowerTopY]
    ], lodSeg(14, 10));
    animGroup.add(markNamedPart(makeMesh('staff_lower_shaft', lowerShaftGeo, matWood)));
    lowerShaftGeo.dispose();

    const offhandBandGeo = makeLatheProfile([
        [0, offhandY - 0.036 * S],
        [L.rShaftMid * 1.16, offhandY - 0.034 * S],
        [L.rShaftMid * 1.32, offhandY - 0.014 * S],
        [L.rShaftMid * 1.24, offhandY],
        [L.rShaftMid * 1.32, offhandY + 0.014 * S],
        [L.rShaftMid * 1.16, offhandY + 0.034 * S],
        [0, offhandY + 0.036 * S]
    ], lodSeg(14, 10));
    animGroup.add(makeMesh('staff_offhand_collar', bakeConvexEdgeHighlight(offhandBandGeo, 0.12), matBrass));
    offhandBandGeo.dispose();

    const ferruleGeo = makeLatheProfile([
        [0, L.bottomY + 0.02 * S],
        [L.rShaftBot * 0.65, L.bottomY + 0.025 * S],
        [L.rShaftBot * 1.45, L.bottomY + 0.065 * S],
        [L.rShaftBot * 1.18, L.bottomY + 0.105 * S],
        [L.rShaftBot * 1.38, ferruleTopY - 0.008 * S],
        [L.rShaftBot * 1.05, ferruleTopY + 0.012 * S],
        [0, ferruleTopY + 0.012 * S]
    ], lodSeg(14, 10));
    animGroup.add(markNamedPart(makeMesh('staff_butt_ferrule', bakeConvexEdgeHighlight(ferruleGeo, 0.14), matBrass)));
    ferruleGeo.dispose();

    const buttGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rShaftBot * 1.15, 0)), 0.15);
    const buttGem = makeMesh('staff_butt_crystal', buttGemGeo, matOrbCore);
    buttGem.scale.set(0.85, 1.55, 0.85);
    buttGem.position.set(0, L.bottomY + 0.008 * S, 0);
    animGroup.add(buttGem);
    buttGemGeo.dispose();

    // 3. Upper tapering shaft & flared arcane collar housing
    const upperBotY = gripRes.topY - 0.025 * S;
    const upperShaftGeo = makeLatheProfile([
        [0, upperBotY],
        [L.rShaftMid * 0.98, upperBotY],
        [L.rShaftMid * 1.04, upperBotY + (L.collarY - upperBotY) * 0.35],
        [L.rShaftTop * 0.96, upperBotY + (L.collarY - upperBotY) * 0.72],
        [L.rShaftTop * 1.24, L.collarY - 0.02 * S],
        [L.rShaftTop * 1.08, L.collarY + 0.02 * S],
        [0, L.collarY + 0.02 * S]
    ], lodSeg(14, 10));
    animGroup.add(markNamedPart(makeMesh('staff_upper_shaft', upperShaftGeo, matWood)));
    upperShaftGeo.dispose();

    const collarHousingGeo = makeLatheProfile([
        [0, L.collarY - 0.075 * S],
        [L.rShaftTop * 1.32, L.collarY - 0.072 * S],
        [L.rShaftTop * 1.62, L.collarY - 0.045 * S],
        [L.rShaftTop * 1.48, L.collarY],
        [L.rShaftTop * 1.78, L.collarY + 0.036 * S],
        [L.rShaftTop * 1.56, L.collarY + 0.056 * S],
        [0, L.collarY + 0.056 * S]
    ], lodSeg(16, 12));
    animGroup.add(markNamedPart(makeMesh('staff_collar_housing', bakeConvexEdgeHighlight(collarHousingGeo, 0.14), matIron)));
    collarHousingGeo.dispose();

    const collarTrimGeo = makeLatheProfile([
        [0, L.collarY + 0.032 * S],
        [L.rShaftTop * 1.88, L.collarY + 0.036 * S],
        [L.rShaftTop * 2.18, L.collarY + 0.058 * S],
        [L.rShaftTop * 1.82, L.collarY + 0.088 * S],
        [L.rShaftTop * 1.42, L.cradleBaseY + 0.012 * S],
        [0, L.cradleBaseY + 0.012 * S]
    ], lodSeg(16, 12));
    animGroup.add(markNamedPart(makeMesh('staff_collar_chalice', bakeConvexEdgeHighlight(collarTrimGeo, 0.15), matBrass)));
    collarTrimGeo.dispose();

    // Chunky 1.8x vinyl brass rivets around the collar ring
    const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
        const rStud = L.rShaftTop * 1.60;
        const stud = makeMesh(`collar_stud_${i}`, rivetGeo, matBrass);
        stud.position.set(Math.cos(ang) * rStud, L.collarY - 0.042 * S, Math.sin(ang) * rStud);
        animGroup.add(stud);
    }
    rivetGeo.dispose();

    // Front (+Z) & Back (-Z) arcane crest medallions with circular 512px canvas decals
    const octPts = [];
    for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
        octPts.push([Math.cos(a) * L.rMedallion, Math.sin(a) * L.rMedallion]);
    }
    const medGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, 0.022 * S, 0.005 * S, {
        axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 2
    }), 0.14);

    const sigilMat = makeCanvasDecal('mat_staff_sigil', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = pal.iron;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = w * 0.055;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = w * 0.03;
        ctx2d.beginPath();
        for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2 - Math.PI * 0.5;
            const r = i % 2 === 0 ? w * 0.34 : w * 0.15;
            const px = cx + Math.cos(a) * r;
            const py = cy + Math.sin(a) * r;
            if (i === 0) ctx2d.moveTo(px, py);
            else ctx2d.lineTo(px, py);
        }
        ctx2d.closePath();
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.09, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 256, height: 256, roughness: 0.24, metalness: 0.32, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.1, nightUseAccent: true
    });

    const medZ = L.rShaftTop * 1.58;
    const medFront = makeMesh('staff_medallion_front', medGeo, matBrass);
    medFront.position.set(0, L.collarY + 0.002 * S, medZ);
    animGroup.add(medFront);
    mountSurfaceDecal('staff_sigil_front', medFront, sigilMat, [L.rMedallion * 1.56, L.rMedallion * 1.56], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const medBack = makeMesh('staff_medallion_back', medGeo, matBrass);
    medBack.position.set(0, L.collarY + 0.002 * S, -medZ);
    animGroup.add(medBack);
    mountSurfaceDecal('staff_sigil_back', medBack, sigilMat, [L.rMedallion * 1.56, L.rMedallion * 1.56], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });
    medGeo.dispose();

    // 4. Bold Oversized Arcane Crown Cradle (2 Hero Outer Crescent Prongs + 2 Inner Stabilizer Prongs + Asymmetric Moon Finial)
    const cradleSpread = L.rOrb * 1.52;
    const prongHeight = L.rOrb * 2.55;
    const outerProngPts = [
        [0.012 * S, -0.025 * S],
        [cradleSpread * 0.56, 0.018 * S],
        [cradleSpread * 1.08, prongHeight * 0.28],
        [cradleSpread * 1.18, prongHeight * 0.64],
        [cradleSpread * 0.84, prongHeight * 0.94],
        [cradleSpread * 0.42, prongHeight * 1.06],
        [cradleSpread * 0.62, prongHeight * 0.82],
        [cradleSpread * 0.86, prongHeight * 0.58],
        [cradleSpread * 0.74, prongHeight * 0.28],
        [0.028 * S, 0.028 * S]
    ];
    const outerProngGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(outerProngPts, 0.036 * S, 0.008 * S, {
        axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
    }), 0.16);

    const prongF = markNamedPart(makeMesh('staff_crown_prong_f', outerProngGeo, matBrass));
    prongF.position.set(0, L.cradleBaseY - 0.012 * S, 0);
    animGroup.add(prongF);

    const prongB = markNamedPart(makeMesh('staff_crown_prong_b', outerProngGeo, matBrass));
    prongB.position.set(0, L.cradleBaseY - 0.012 * S, 0);
    prongB.rotation.y = Math.PI;
    animGroup.add(prongB);
    outerProngGeo.dispose();

    // Inner iron reinforcement ribs on the outer prongs
    for (const sz of [-1, 1]) {
        const ribCurve = [
            [0, L.cradleBaseY + 0.005 * S, sz * 0.032 * S],
            [0, L.cradleBaseY + prongHeight * 0.26, sz * cradleSpread * 0.90],
            [0, L.cradleBaseY + prongHeight * 0.60, sz * cradleSpread * 0.98],
            [0, L.cradleBaseY + prongHeight * 0.86, sz * cradleSpread * 0.68]
        ];
        const ribGeo = bakeConvexEdgeHighlight(makeTaperedTube(ribCurve, [0.015 * S, 0.017 * S, 0.014 * S, 0.009 * S], lodSeg(14, 10), 8, {
            profile: 'd_trim', normalHint: [0, 0, sz]
        }), 0.12);
        animGroup.add(makeMesh(`staff_prong_rib_${sz > 0 ? 'f' : 'b'}`, ribGeo, matIron));
        ribGeo.dispose();
    }

    // 2 Secondary Side Stabilizer Prongs (+X / -X) for full 360-degree depth
    const sideSpread = L.rOrb * 1.24;
    const sideHeight = L.rOrb * 1.92;
    for (const sx of [-1, 1]) {
        const sidePts = [
            [sx * 0.022 * S, L.cradleBaseY - 0.015 * S, 0],
            [sx * sideSpread * 0.72, L.cradleBaseY + sideHeight * 0.24, 0],
            [sx * sideSpread * 1.02, L.cradleBaseY + sideHeight * 0.66, 0],
            [sx * sideSpread * 0.66, L.cradleBaseY + sideHeight * 1.02, 0]
        ];
        const sideGeo = bakeConvexEdgeHighlight(makeTaperedTube(sidePts, [0.020 * S, 0.022 * S, 0.017 * S, 0.009 * S], lodSeg(14, 10), 8, {
            profile: 'd_trim', normalHint: [sx, 0, 0]
        }), 0.14);
        animGroup.add(markNamedPart(makeMesh(`staff_side_prong_${sx > 0 ? 'l' : 'r'}`, sideGeo, matWood)));
        sideGeo.dispose();

        const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.032 * S, 0.026 * S, 0.008 * S, 2, 2.4));
        const cap = makeMesh(`staff_side_cap_${sx > 0 ? 'l' : 'r'}`, capGeo, matBrass);
        cap.position.set(sx * sideSpread * 0.66, L.cradleBaseY + sideHeight * 1.02, 0);
        animGroup.add(cap);
        capGeo.dispose();
    }

    // Hero Asymmetric Accent: Swept Crescent Moon Finial perched on the +Z prong tip
    const moonPts = [
        [0, 0], [0.038 * S, 0.018 * S], [0.056 * S, 0.056 * S],
        [0.044 * S, 0.098 * S], [0.014 * S, 0.118 * S],
        [0.026 * S, 0.084 * S], [0.028 * S, 0.052 * S], [0.012 * S, 0.024 * S]
    ];
    const moonGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(moonPts, 0.018 * S, 0.004 * S, {
        axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2
    }), 0.16);
    const moonFinial = markNamedPart(makeMesh('staff_crescent_finial', moonGeo, matBrass));
    moonFinial.position.set(0, L.cradleBaseY + prongHeight * 0.96, cradleSpread * 0.44);
    animGroup.add(moonFinial);
    moonGeo.dispose();

    // 5. Floating Volumetric Arcane Orb Core under core_pivot (role: 'energy_core')
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.orbCenterY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 1.4 }
    }));

    const innerCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.IcosahedronGeometry(L.rOrb * 0.56, 1)), 0.18);
    const innerCrystal = markNamedPart(makeMesh('staff_orb_crystal', innerCrystalGeo, matOrbCore, false));
    innerCrystal.userData.allowFloat = true;
    corePivot.add(innerCrystal);
    innerCrystalGeo.dispose();

    const orbSphereGeo = new THREE.SphereGeometry(L.rOrb, lodSeg(20, 14), lodSeg(14, 10));
    const orbShell = makeVolumetricShellPair('staff_orb_shell', orbSphereGeo, matOrbCore, matOrbHalo, {
        coreScale: 0.72, gltfSafeOpaqueCore: true
    });
    orbShell.coreMesh.userData.allowFloat = true;
    orbShell.haloMesh.userData.allowFloat = true;
    corePivot.add(markNamedPart(orbShell.group));
    orbSphereGeo.dispose();

    // 6. Counter-Rotating Astrolabe Orbit Rings (controlled by structure knob hasOrbitRings)
    if (L.hasOrbitRings) {
        const ring1Pivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.orbCenterY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ring1Off = makeOffsetGroup(ring1Pivot, 'ring_1_offset', { rot: [0.42, 0, 0.28] });
        const torus1Geo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rRingInner, 0.0085 * S, 8, lodSeg(28, 18)), 0.14);
        const ring1Mesh = makeMesh('staff_astrolabe_ring_1', torus1Geo, matBrass, false);
        ring1Mesh.rotation.x = Math.PI * 0.5;
        ring1Mesh.userData.allowFloat = true;
        ring1Off.add(ring1Mesh);
        torus1Geo.dispose();

        const pipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)), 0.16);
        for (let i = 0; i < 4; i++) {
            const a = (i / 4) * Math.PI * 2;
            const pip = makeMesh(`ring_1_rune_${i}`, pipGeo, matOrbCore, false);
            pip.position.set(Math.cos(a) * L.rRingInner, 0, Math.sin(a) * L.rRingInner);
            pip.userData.allowFloat = true;
            ring1Off.add(pip);
        }

        const ring2Pivot = markNamedPart(mountPivotAtLocal('ring_2_pivot', animGroup, [0, L.orbCenterY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: -16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ring2Off = makeOffsetGroup(ring2Pivot, 'ring_2_offset', { rot: [-0.36, 0.55, -0.32] });
        const torus2Geo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rRingOuter, 0.007 * S, 8, lodSeg(30, 20)), 0.14);
        const ring2Mesh = makeMesh('staff_astrolabe_ring_2', torus2Geo, matIron, false);
        ring2Mesh.rotation.x = Math.PI * 0.5;
        ring2Mesh.userData.allowFloat = true;
        ring2Off.add(ring2Mesh);
        torus2Geo.dispose();

        for (let i = 0; i < 2; i++) {
            const a = i * Math.PI;
            const node = makeMesh(`ring_2_rune_${i}`, pipGeo, matBrass, false);
            node.scale.set(1.25, 1.25, 1.25);
            node.position.set(Math.cos(a) * L.rRingOuter, 0, Math.sin(a) * L.rRingOuter);
            node.userData.allowFloat = true;
            ring2Off.add(node);
        }
        pipGeo.dispose();
    }

    // 7. Skinned Arcane Silk Ribbon Tassel under Upper Collar (tassel_pivot -> tassel_1..3_bone)
    const tasselRingGeo = new THREE.TorusGeometry(0.018 * S, 0.0055 * S, 6, 12);
    const tasselRing = makeMesh('staff_tassel_ring', tasselRingGeo, matBrass);
    tasselRing.position.set(L.rShaftTop * 1.48, L.collarY - 0.068 * S, -0.014 * S);
    tasselRing.rotation.y = Math.PI * 0.5;
    animGroup.add(tasselRing);
    tasselRingGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [L.rShaftTop * 1.48, L.collarY - 0.076 * S, -0.014 * S], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
    }));
    const tassel = makeSkinnedTube('staff_arcane_ribbon', [
        [0, 0, 0],
        [0.012 * S, -0.072 * S, -0.014 * S],
        [0.020 * S, -0.148 * S, -0.022 * S]
    ], [0.014 * S, 0.024 * S, 0.008 * S], matRibbon, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
    });
    for (const b of tassel.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    // 8. Standard Sockets & Analytical Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, offhandY, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.crownTopY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });

    addAutoCollider(animGroup, { name: 'col_staff_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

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