// Asset: steel_magic_wand | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon (arcane_staff / mage_chibi) | Rig: handheld_showcase
// Pivot: grip-center [0,0,0] | Tip: +Y | 5-Layer Forged Steel & Arcane Core

export const meta = {
    id: 'steel_magic_wand',
    name: 'Steel Magic Wand',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'arcane_focus', 'energy_core'],
    sceneTags: ['weapon', 'wand', 'magic', 'steel', 'mage', 'arcane', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wandLength: { type: 'number', group: 'proportion', default: 0.56, min: 0.44, max: 0.72, step: 0.04 },
        crownWidth: { type: 'number', group: 'proportion', default: 0.22, min: 0.16, max: 0.28, step: 0.03 },
        ringCount: { type: 'number', group: 'structure', default: 2, min: 0, max: 2, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Aether Steel Wand', values: { rarity: 'epic', accentColor: '', wandLength: 0.56, crownWidth: 0.22, ringCount: 2, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Apprentice Steel Wand', values: { rarity: 'rare', accentColor: '', wandLength: 0.44, crownWidth: 0.16, ringCount: 0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Archmage Scepter Wand', values: { rarity: 'legendary', accentColor: '', wandLength: 0.72, crownWidth: 0.28, ringCount: 2, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Starlight Conduit', values: { rarity: 'epic', accentColor: '#00E5FF', wandLength: 0.60, crownWidth: 0.22, ringCount: 1, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Runic Forge Wand', values: { rarity: 'legendary', accentColor: '#FF9E2C', wandLength: 0.52, crownWidth: 0.25, ringCount: 1, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['arcane_spellbook_tome', 'crystal_mana_potion', 'starlight_wizard_hat', 'runed_mage_staff'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, makeOffsetGroup,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeLatheProfile, makeRoundedBox, makeTaperedTube,
        makeFaceted, makeSkinnedTube, makeVolumetricShellPair,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerMaterialEffect, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wandLength = clamp(options.wandLength, 0.44, 0.72, 0.56);
    const crownWidth = clamp(options.crownWidth, 0.16, 0.28, 0.22);
    const ringCount = clampInt(options.ringCount, 0, 2, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, wandLength, crownWidth, ringCount, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { steel: '#B8C4D0', trim: '#8E9BAA', iron: '#3A414A', grip: '#4D3322', tassel: '#2F6FD6', glow: '#00E5FF' },
        epic: { steel: '#C4D0DC', trim: '#B89B5E', iron: '#343A46', grip: '#422C3A', tassel: '#5C3B9E', glow: '#38B6FF' },
        legendary: { steel: '#D6E0EA', trim: '#D4A24C', iron: '#2F3540', grip: '#5A3A22', tassel: '#C93B4B', glow: '#FF3B6B' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.20 * S,
        rGrip: 0.023 * S,
        guardW: 0.135 * S,
        guardThickX: 0.056 * S,
        shaftLen: wandLength * 0.62 * S,
        rShaftBase: 0.026 * S,
        rShaftMid: 0.019 * S,
        rShaftTop: 0.032 * S,
        crownW: crownWidth * S,
        crownH: wandLength * 0.38 * S,
        crownThickX: 0.034 * S,
        rCore: crownWidth * 0.22 * S,
        rRing1: crownWidth * 0.36 * S,
        rRing2: crownWidth * 0.46 * S,
        ringCount
    });

    const matSteel = makeMat('mat_wand_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92,
        weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_wand_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matIron = makeMat('mat_wand_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.80
    });
    const matGrip = makeMat('mat_wand_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matTassel = makeMat('mat_wand_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matCrystal = makeMat('mat_wand_crystal', 'emissive_core', {
        color: glowHex, roughness: 0.08, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matHalo = makeMat('mat_wand_halo', 'glass_clear', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        transparent: true, opacity: nightMode ? 0.34 : 0.22, depthWrite: false, side: THREE.FrontSide,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.85 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });
    registerMaterialEffect(matCrystal, { pulseHz: 1.4, pulseAmpRange: [0.85, 1.25] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wand_steel) matByName.mat_wand_steel.color.set(p.steel);
        if (matByName.mat_wand_trim) matByName.mat_wand_trim.color.set(p.trim);
        if (matByName.mat_wand_iron) matByName.mat_wand_iron.color.set(p.iron);
        if (matByName.mat_wand_grip) matByName.mat_wand_grip.color.set(p.grip);
        if (matByName.mat_wand_tassel) matByName.mat_wand_tassel.color.set(p.tassel);
        if (matByName.mat_wand_crystal) {
            matByName.mat_wand_crystal.color.set(g);
            setDayEmissive(matByName.mat_wand_crystal, g, 0.42);
            setNightEmissive(matByName.mat_wand_crystal, g, 1.55);
        }
        if (matByName.mat_wand_halo) {
            matByName.mat_wand_halo.color.set(g);
            matByName.mat_wand_halo.opacity = applied.nightMode ? 0.34 : 0.22;
            setDayEmissive(matByName.mat_wand_halo, g, 0.25);
            setNightEmissive(matByName.mat_wand_halo, g, 0.85);
        }
    });

    // Layer 4: Ergonomic wrapped leather grip & sculpted pommel centered at [0, 0, 0]
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matTrim, gem: matCrystal }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    // Pommel loop + short skinned silk tassel
    const pommelRingGeo = new THREE.TorusGeometry(0.018 * S, 0.005 * S, 6, 12);
    const pommelRing = makeMesh('wand_pommel_ring', pommelRingGeo, matSteel);
    pommelRing.position.set(0, gripRes.pommelBottomY - 0.009 * S, 0);
    animGroup.add(pommelRing);
    pommelRingGeo.dispose();

    const tasselBeadGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    const tasselBead = makeMesh('wand_tassel_bead', tasselBeadGeo, matTrim);
    tasselBead.position.set(0, gripRes.pommelBottomY - 0.022 * S, 0);
    animGroup.add(tasselBead);
    tasselBeadGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.022 * S, 0], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-40, 40], z: [-40, 40] }
    }));
    const tassel = makeSkinnedTube('wand_pommel_tassel', [
        [0, 0, 0], [0.006 * S, -0.058 * S, -0.008 * S], [0.012 * S, -0.118 * S, -0.014 * S]
    ], [0.013 * S, 0.020 * S, 0.007 * S], matTassel, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
    });
    for (const b of tassel.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    // Layer 3: Sculpted steel handguard collar & dark iron seat
    const guardY = gripRes.topY + 0.018 * S;
    const ghw = L.guardW * 0.5;
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-ghw, 0.014 * S], [-ghw * 0.65, -0.022 * S], [0, -0.032 * S],
        [ghw * 0.65, -0.022 * S], [ghw, 0.014 * S], [ghw * 0.82, 0.044 * S],
        [ghw * 0.34, 0.030 * S], [0, 0.048 * S], [-ghw * 0.34, 0.030 * S], [-ghw * 0.82, 0.044 * S]
    ], L.guardThickX, 0.009 * S, { axis: 'x', cornerRadius: 0.009 * S, bevelSegments: 2 }), 0.15);
    const guardMesh = markNamedPart(makeMesh('wand_guard_collar', guardGeo, matSteel));
    guardMesh.position.set(0, guardY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const collarSeatGeo = makeLatheProfile([
        [0, 0], [L.rShaftBase * 1.28, 0], [L.rShaftBase * 1.38, 0.014 * S],
        [L.rShaftBase * 1.18, 0.036 * S], [0, 0.036 * S]
    ], 12);
    const collarSeat = makeMesh('wand_collar_seat', collarSeatGeo, matIron);
    collarSeat.position.set(0, guardY + 0.032 * S, 0);
    animGroup.add(collarSeat);
    collarSeatGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const riv = makeMesh(`wand_guard_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matTrim);
            riv.position.set(sx * (L.guardThickX * 0.48), guardY + 0.010 * S, sz * (ghw * 0.58));
            animGroup.add(riv);
        }
    }

    // Layer 2: Fluted forged steel shaft with mid-node collar, rune studs & asymmetric tuning fin
    const shaftStartY = guardY + 0.056 * S;
    const shaftGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rShaftBase * 1.12, 0], [L.rShaftBase, 0.03 * S],
        [L.rShaftMid * 0.96, L.shaftLen * 0.34], [L.rShaftMid * 1.26, L.shaftLen * 0.48],
        [L.rShaftMid * 0.92, L.shaftLen * 0.62], [L.rShaftTop * 0.95, L.shaftLen * 0.88],
        [L.rShaftTop * 1.15, L.shaftLen], [0, L.shaftLen]
    ], 10), 0.12);
    const shaftMesh = markNamedPart(makeMesh('wand_steel_shaft', shaftGeo, matSteel));
    shaftMesh.position.set(0, shaftStartY, 0);
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    const midNodeY = shaftStartY + L.shaftLen * 0.48;
    const midCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rShaftMid * 3.1, 0.044 * S, L.rShaftMid * 3.1, 0.009 * S, 2, 2.45));
    const midCollar = makeMesh('wand_mid_collar', midCollarGeo, matIron);
    midCollar.position.set(0, midNodeY, 0);
    animGroup.add(midCollar);
    midCollarGeo.dispose();

    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rShaftMid * 1.3, 0.056 * S, 0.018 * S, 0.005 * S, 2, 2.4));
    for (const sz of [-1, 1]) {
        const lug = makeMesh(`wand_mid_lug_${sz > 0 ? 'f' : 'b'}`, lugGeo, matTrim);
        lug.position.set(0, midNodeY, sz * (L.rShaftMid * 1.48));
        animGroup.add(lug);
    }
    lugGeo.dispose();

    const pipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)));
    for (const sx of [-1, 1]) {
        const pip = makeMesh(`wand_shaft_rune_${sx > 0 ? 'l' : 'r'}`, pipGeo, matCrystal, false);
        pip.position.set(sx * (L.rShaftMid * 1.54), midNodeY, 0);
        animGroup.add(pip);
    }
    pipGeo.dispose();

    // Asymmetric forged steel arcane focus fin on +Z mid-shaft
    const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, -0.022 * S], [0.036 * S, -0.004 * S], [0.048 * S, 0.036 * S],
        [0.024 * S, 0.056 * S], [0, 0.032 * S]
    ], 0.014 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.14);
    const sideFin = makeMesh('wand_side_fin', finGeo, matSteel);
    sideFin.position.set(0, midNodeY + 0.004 * S, L.rShaftMid * 1.25);
    animGroup.add(sideFin);
    finGeo.dispose();

    // Upper crest medallion with circular arcane decal on +X and -X faces
    const crestY = shaftStartY + L.shaftLen * 0.80;
    const crestBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.068 * S, 0.068 * S, 0.010 * S, 2, 2.5));
    const crestBlock = makeMesh('wand_crest_medallion', crestBlockGeo, matIron);
    crestBlock.position.set(0, crestY, 0);
    animGroup.add(crestBlock);
    crestBlockGeo.dispose();

    const crestDecalMat = makeCanvasDecal('mat_wand_crest_decal', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = pal.iron;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        for (let i = 0; i < 4; i++) {
            const a = i * Math.PI * 0.5;
            const px = cx + Math.cos(a) * w * 0.34;
            const py = cy + Math.sin(a) * h * 0.34;
            const mx = cx + Math.cos(a + Math.PI * 0.25) * w * 0.12;
            const my = cy + Math.sin(a + Math.PI * 0.25) * h * 0.12;
            if (i === 0) ctx2d.moveTo(px, py);
            else ctx2d.lineTo(px, py);
            ctx2d.lineTo(mx, my);
        }
        ctx2d.closePath();
        ctx2d.fillStyle = glowHex;
        ctx2d.fill();
        ctx2d.stroke();
    }, { width: 256, height: 256, roughness: 0.26, metalness: 0.32, clipCircle: true });
    mountSurfaceDecal('wand_crest_decal_l', crestBlock, crestDecalMat, [0.048 * S, 0.048 * S], { face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('wand_crest_decal_r', crestBlock, crestDecalMat, [0.048 * S, 0.048 * S], { face: '-x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup });

    // Layer 3 & 5: Forged steel crown chalice, twin swept prongs & lateral spires
    const crownBaseY = shaftStartY + L.shaftLen - 0.010 * S;
    const chaliceGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rShaftTop * 1.05, 0], [L.rShaftTop * 1.55, 0.024 * S],
        [L.rShaftTop * 1.85, 0.056 * S], [L.rShaftTop * 1.45, 0.068 * S], [0, 0.052 * S]
    ], 12), 0.14);
    const chaliceMesh = markNamedPart(makeMesh('wand_crown_chalice', chaliceGeo, matSteel));
    chaliceMesh.position.set(0, crownBaseY, 0);
    animGroup.add(chaliceMesh);
    chaliceGeo.dispose();

    const innerCupGeo = makeLatheProfile([
        [0, 0], [L.rShaftTop * 1.15, 0], [L.rShaftTop * 1.32, 0.022 * S], [0, 0.022 * S]
    ], 12);
    const innerCup = makeMesh('wand_crown_inner_cup', innerCupGeo, matIron);
    innerCup.position.set(0, crownBaseY + 0.042 * S, 0);
    animGroup.add(innerCup);
    innerCupGeo.dispose();

    const trimRingGeo = new THREE.TorusGeometry(L.rShaftTop * 1.62, 0.007 * S, 8, 16);
    const trimRing = makeMesh('wand_crown_trim_ring', trimRingGeo, matTrim);
    trimRing.rotation.x = Math.PI * 0.5;
    trimRing.position.set(0, crownBaseY + 0.044 * S, 0);
    animGroup.add(trimRing);
    trimRingGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const ang = (i + 0.5) * Math.PI * 0.5;
        const cRiv = makeMesh(`wand_chalice_rivet_${i}`, rivetGeo, matTrim);
        cRiv.position.set(Math.cos(ang) * L.rShaftTop * 1.52, crownBaseY + 0.028 * S, Math.sin(ang) * L.rShaftTop * 1.52);
        animGroup.add(cRiv);
    }
    rivetGeo.dispose();

    const chw = L.crownW * 0.5;
    const prongPts = [
        [0.018 * S, 0.022 * S], [chw * 0.68, 0.042 * S], [chw * 1.02, L.crownH * 0.44],
        [chw * 0.88, L.crownH * 0.84], [chw * 0.48, L.crownH * 1.02], [chw * 0.34, L.crownH * 0.90],
        [chw * 0.64, L.crownH * 0.68], [chw * 0.70, L.crownH * 0.40], [chw * 0.38, 0.068 * S],
        [0.012 * S, 0.052 * S]
    ];
    const prongGeoF = bakeConvexEdgeHighlight(makeBeveledExtrude(prongPts, L.crownThickX, 0.007 * S, {
        axis: 'x', cornerRadius: 0.007 * S, bevelSegments: 2
    }), 0.15);
    const prongF = markNamedPart(makeMesh('wand_crown_prong_f', prongGeoF, matSteel));
    prongF.position.set(0, crownBaseY + 0.016 * S, 0);
    animGroup.add(prongF);

    const prongB = markNamedPart(makeMesh('wand_crown_prong_b', prongGeoF, matSteel));
    prongB.position.set(0, crownBaseY + 0.016 * S, 0);
    prongB.rotation.y = Math.PI;
    animGroup.add(prongB);
    prongGeoF.dispose();

    const tipBeadGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)));
    for (const sz of [-1, 1]) {
        const tipBead = makeMesh(`wand_prong_tip_${sz > 0 ? 'f' : 'b'}`, tipBeadGeo, matTrim);
        tipBead.position.set(0, crownBaseY + 0.016 * S + L.crownH * 0.94, sz * chw * 0.46);
        animGroup.add(tipBead);
    }
    tipBeadGeo.dispose();

    for (const sx of [-1, 1]) {
        const spireGeo = bakeConvexEdgeHighlight(makeTaperedTube([
            [sx * L.rShaftTop * 1.15, crownBaseY + 0.040 * S, 0],
            [sx * chw * 0.64, crownBaseY + L.crownH * 0.34, 0],
            [sx * chw * 0.46, crownBaseY + L.crownH * 0.62, 0]
        ], [0.016 * S, 0.012 * S, 0.005 * S], 10, 8, { profile: 'blade_lock', normalHint: [0, 0, 1] }), 0.14);
        const spire = makeMesh(`wand_crown_spire_${sx > 0 ? 'l' : 'r'}`, spireGeo, matTrim);
        animGroup.add(spire);
        spireGeo.dispose();
    }

    // Layer 5: Levitating faceted arcane crystal core under core_pivot + volumetric aura pair
    const coreY = crownBaseY + 0.016 * S + L.crownH * 0.56;
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, coreY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 1.4 }
    }));
    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)), 0.18);
    crystalGeo.scale(0.76, 1.38, 0.76);
    const corePair = makeVolumetricShellPair('wand_arcane_core', crystalGeo, matCrystal, matHalo, { coreScale: 0.86 });
    corePair.coreMesh.userData.allowFloat = true;
    corePair.haloMesh.userData.allowFloat = true;
    corePivot.add(corePair.group);
    crystalGeo.dispose();

    // Counter-rotating arcane gyro rings controlled by structure knob ringCount (0, 1, or 2)
    if (L.ringCount >= 1) {
        const ring1Pivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, coreY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ring1Off = makeOffsetGroup(ring1Pivot, 'ring_1_offset', { rot: [0.34, 0, 0.24], pos: [0, 0, 0] });
        const r1Geo = new THREE.TorusGeometry(L.rRing1, 0.0065 * S, 8, 24);
        const r1Mesh = makeMesh('wand_gyro_ring_1', r1Geo, matTrim);
        r1Mesh.rotation.x = Math.PI * 0.5;
        r1Mesh.userData.allowFloat = true;
        ring1Off.add(r1Mesh);
        r1Geo.dispose();

        const studGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.009 * S, 0)));
        for (let i = 0; i < 4; i++) {
            const a = i * Math.PI * 0.5;
            const stud = makeMesh(`wand_ring1_stud_${i}`, studGeo, matCrystal, false);
            stud.position.set(Math.cos(a) * L.rRing1, 0, Math.sin(a) * L.rRing1);
            stud.userData.allowFloat = true;
            ring1Off.add(stud);
        }
        studGeo.dispose();
    }

    if (L.ringCount >= 2) {
        const ring2Pivot = markNamedPart(mountPivotAtLocal('ring_2_pivot', animGroup, [0, coreY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: -16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ring2Off = makeOffsetGroup(ring2Pivot, 'ring_2_offset', { rot: [-0.38, 0, -0.28], pos: [0, 0, 0] });
        const r2Geo = new THREE.TorusGeometry(L.rRing2, 0.0055 * S, 8, 28);
        const r2Mesh = makeMesh('wand_gyro_ring_2', r2Geo, matSteel);
        r2Mesh.rotation.x = Math.PI * 0.5;
        r2Mesh.userData.allowFloat = true;
        ring2Off.add(r2Mesh);
        r2Geo.dispose();

        const nodeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.016 * S, 0.016 * S, 0.004 * S, 2, 2.4));
        for (let i = 0; i < 4; i++) {
            const a = (i + 0.5) * Math.PI * 0.5;
            const node = makeMesh(`wand_ring2_node_${i}`, nodeGeo, matTrim);
            node.position.set(Math.cos(a) * L.rRing2, 0, Math.sin(a) * L.rRing2);
            node.userData.allowFloat = true;
            ring2Off.add(node);
        }
        nodeGeo.dispose();
    }

    const tipY = crownBaseY + 0.016 * S + L.crownH * 1.06;
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_wand_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}