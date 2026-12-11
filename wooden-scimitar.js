// Asset: wooden_scimitar | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl_chibi wooden training scimitar with laminated curved blade, swept S-guard, and skinned tassel.
export const meta = {
    id: 'wooden_scimitar',
    name: 'Wooden Scimitar',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.58, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'training_weapon', 'curved_blade'],
    sceneTags: ['weapon', 'scimitar', 'wooden', 'training', 'sword', 'arabian', 'pirate', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        woodFinish: { type: 'select', group: 'style', default: 'warm_oak', options: ['warm_oak', 'aged_walnut', 'desert_cedar'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.78, min: 0.62, max: 0.94, step: 0.08 },
        guardWidth: { type: 'number', group: 'proportion', default: 0.24, min: 0.18, max: 0.30, step: 0.04 },
        hasBrassBands: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.18, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Warm Oak Scimitar', values: { woodFinish: 'warm_oak', accentColor: '', bladeLength: 0.78, guardWidth: 0.24, hasBrassBands: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Practice Short Blade', values: { woodFinish: 'desert_cedar', accentColor: '', bladeLength: 0.62, guardWidth: 0.18, hasBrassBands: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Master Training Sabre', values: { woodFinish: 'aged_walnut', accentColor: '#D4A24C', bladeLength: 0.94, guardWidth: 0.30, hasBrassBands: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Runed Night Scimitar', values: { woodFinish: 'aged_walnut', accentColor: '#00E5FF', bladeLength: 0.82, guardWidth: 0.24, hasBrassBands: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide-Guard Nomad', values: { woodFinish: 'desert_cedar', accentColor: '#FF9E2C', bladeLength: 0.72, guardWidth: 0.28, hasBrassBands: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['wooden_buckler_shield', 'arabian_training_dummy', 'desert_nomad_ranger', 'stylized_weapon_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeTaperedTube, makeFaceted, makeSkinnedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const woodFinish = pick(options.woodFinish, ['warm_oak', 'aged_walnut', 'desert_cedar'], 'warm_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.62, 0.94, 0.78);
    const guardWidth = clamp(options.guardWidth, 0.18, 0.30, 0.24);
    const hasBrassBands = options.hasBrassBands !== undefined ? Boolean(options.hasBrassBands) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.18, 1.0);

    setAppliedOptions({ woodFinish, accentColor, bladeLength, guardWidth, hasBrassBands, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags,
        rarity: hasBrassBands ? 'uncommon' : 'common'
    });

    const PALETTES = {
        warm_oak: { wood: '#A47143', darkWood: '#633E21', edgeWood: '#C89B6B', brass: '#D4A24C', iron: '#3A414A', leather: '#52321E', cloth: '#C93B4B', glow: '#FF9E2C' },
        aged_walnut: { wood: '#7D5130', darkWood: '#472B17', edgeWood: '#A87B52', brass: '#C9963F', iron: '#333942', leather: '#3D2416', cloth: '#2F6FD6', glow: '#00E5FF' },
        desert_cedar: { wood: '#BC844F', darkWood: '#764927', edgeWood: '#DFB684', brass: '#DCA950', iron: '#434A54', leather: '#633C22', cloth: '#3B8C5A', glow: '#FF9E2C' }
    };
    const pal = PALETTES[woodFinish] || PALETTES.warm_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.21 * S,
        rGrip: 0.024 * S,
        guardW: guardWidth * S,
        guardH: 0.082 * S,
        guardThickX: 0.062 * S,
        bladeLen: bladeLength * S,
        bladeWBase: 0.092 * S,
        bladeThickX: 0.044 * S,
        rRivet: 0.010 * S
    });

    const matWood = makeMat('mat_scimitar_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood', weathering: 'subtle'
    });
    const matDarkWood = makeMat('mat_scimitar_darkwood', 'wood_natural', {
        color: pal.darkWood, roughness: 0.78, metalness: 0.03, microKind: 'wood', weathering: 'subtle'
    });
    const matEdgeWood = makeMat('mat_scimitar_edgewood', 'wood_natural', {
        color: pal.edgeWood, roughness: 0.66, metalness: 0.04, microKind: 'wood'
    });
    const matBrass = makeMat('mat_scimitar_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matIron = makeMat('mat_scimitar_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.82
    });
    const matLeather = makeMat('mat_scimitar_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matCloth = makeMat('mat_scimitar_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_scimitar_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.40,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.woodFinish] || PALETTES.warm_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_scimitar_wood) matByName.mat_scimitar_wood.color.set(p.wood);
        if (matByName.mat_scimitar_darkwood) matByName.mat_scimitar_darkwood.color.set(p.darkWood);
        if (matByName.mat_scimitar_edgewood) matByName.mat_scimitar_edgewood.color.set(p.edgeWood);
        if (matByName.mat_scimitar_brass) matByName.mat_scimitar_brass.color.set(p.brass);
        if (matByName.mat_scimitar_iron) matByName.mat_scimitar_iron.color.set(p.iron);
        if (matByName.mat_scimitar_leather) matByName.mat_scimitar_leather.color.set(p.leather);
        if (matByName.mat_scimitar_cloth) matByName.mat_scimitar_cloth.color.set(p.cloth);
        if (matByName.mat_scimitar_gem) {
            matByName.mat_scimitar_gem.color.set(g);
            setDayEmissive(matByName.mat_scimitar_gem, g, 0.22);
            setNightEmissive(matByName.mat_scimitar_gem, g, 1.40);
        }
    });

    // 1. Sculpted Leather-Wrapped Grip & Curved Scimitar Pommel Hook
    const gripRes = buildSculptedWeaponGrip({ grip: matLeather, metal: matBrass, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'scimitar_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const pommelHookGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.024 * S, 0.024 * S], [0.028 * S, 0.024 * S],
        [0.056 * S, -0.008 * S], [0.052 * S, -0.036 * S],
        [0.012 * S, -0.044 * S], [-0.028 * S, -0.026 * S]
    ], 0.044 * S, 0.009 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.12);
    const pommelHook = markNamedPart(makeMesh('scimitar_pommel_hook', pommelHookGeo, matDarkWood));
    pommelHook.position.set(0, gripRes.pommelBottomY + 0.006 * S, 0);
    animGroup.add(pommelHook);
    pommelHookGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sx of [-1, 1]) {
        const stud = makeMesh(`pommel_stud_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
        stud.position.set(sx * 0.023 * S, gripRes.pommelBottomY - 0.012 * S, 0.018 * S);
        animGroup.add(stud);
    }

    const ringGeo = new THREE.TorusGeometry(0.019 * S, 0.0055 * S, 6, 12);
    const pommelRing = makeMesh('scimitar_pommel_ring', ringGeo, matBrass);
    pommelRing.position.set(0, gripRes.pommelBottomY - 0.038 * S, -0.006 * S);
    animGroup.add(pommelRing);
    ringGeo.dispose();

    const knotGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
    const tasselKnot = makeMesh('scimitar_tassel_knot', knotGeo, matCloth);
    tasselKnot.position.set(0, gripRes.pommelBottomY - 0.054 * S, -0.006 * S);
    animGroup.add(tasselKnot);
    knotGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.056 * S, -0.006 * S], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
    }));
    const tassel = makeSkinnedTube('scimitar_tassel', [
        [0, 0, 0], [0.006 * S, -0.064 * S, -0.012 * S], [0.011 * S, -0.135 * S, -0.018 * S]
    ], [0.014 * S, 0.022 * S, 0.008 * S], matCloth, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
    });
    for (const b of tassel.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    // 2. Swept S-Curve Crossguard, Brass Bolster & Ricasso Collar
    const guardY = gripRes.topY + 0.024 * S;
    const ferruleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.032 * S, 0.068 * S, 0.008 * S, 2, 2.4));
    const ferrule = makeMesh('scimitar_ferrule_band', ferruleGeo, matIron);
    ferrule.position.set(0, gripRes.topY - 0.002 * S, 0);
    animGroup.add(ferrule);
    ferruleGeo.dispose();

    const hw = L.guardW * 0.5;
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, 0.044 * S], [-hw * 0.62, 0.006 * S], [-hw * 0.20, -0.026 * S],
        [hw * 0.24, -0.026 * S], [hw * 0.72, -0.044 * S], [hw, -0.018 * S],
        [hw * 0.88, 0.016 * S], [hw * 0.36, 0.026 * S], [0, 0.036 * S],
        [-hw * 0.42, 0.034 * S], [-hw * 0.84, 0.064 * S]
    ], L.guardThickX, 0.011 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.14);
    const guardMesh = markNamedPart(makeMesh('scimitar_crossguard_core', guardGeo, matDarkWood));
    guardMesh.position.set(0, guardY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const bolsterGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw * 0.44, 0.022 * S], [0, -0.030 * S], [hw * 0.44, -0.024 * S],
        [hw * 0.38, 0.022 * S], [0, 0.042 * S], [-hw * 0.38, 0.036 * S]
    ], L.guardThickX + 0.012 * S, 0.009 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.15);
    const bolsterMesh = markNamedPart(makeMesh('scimitar_guard_bolster', bolsterGeo, matBrass));
    bolsterMesh.position.set(0, guardY, 0);
    animGroup.add(bolsterMesh);
    bolsterGeo.dispose();

    const finialGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.74, 0.042 * S, 0.042 * S, 0.012 * S, 2, 2.5));
    const finialF = makeMesh('guard_finial_f', finialGeo, matBrass);
    finialF.position.set(0, guardY - 0.010 * S, hw - 0.008 * S);
    animGroup.add(finialF);
    const finialB = makeMesh('guard_finial_b', finialGeo, matBrass);
    finialB.position.set(0, guardY + 0.050 * S, -hw + 0.008 * S);
    animGroup.add(finialB);
    finialGeo.dispose();

    for (const sx of [-1, 1]) {
        const rivF = makeMesh(`guard_rivet_${sx > 0 ? 'l' : 'r'}_f`, rivetGeo, matIron);
        rivF.position.set(sx * (L.guardThickX * 0.50), guardY - 0.006 * S, hw * 0.58);
        animGroup.add(rivF);
        const rivB = makeMesh(`guard_rivet_${sx > 0 ? 'l' : 'r'}_b`, rivetGeo, matIron);
        rivB.position.set(sx * (L.guardThickX * 0.50), guardY + 0.028 * S, -hw * 0.58);
        animGroup.add(rivB);
    }

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, guardY + 0.006 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['x'],
        idleMotion: { spinRpm: roleProfile.enableEnergyCore ? 12 : 0, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
    for (const sx of [-1, 1]) {
        const gemMesh = makeMesh(`scimitar_core_gem_${sx > 0 ? 'l' : 'r'}`, gemGeo, matGem, false);
        gemMesh.scale.set(0.55, 1.0, 1.0);
        gemMesh.position.set(sx * (L.guardThickX * 0.50 + 0.007 * S), 0, 0);
        corePivot.add(gemMesh);
    }
    gemGeo.dispose();

    const ricassoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.88, 0.095 * S, L.bladeWBase * 1.20, 0.012 * S, 2, 2.4));
    const ricasso = markNamedPart(makeMesh('scimitar_ricasso_collar', ricassoGeo, matDarkWood));
    ricasso.position.set(0, guardY + 0.058 * S, 0.004 * S);
    animGroup.add(ricasso);
    ricassoGeo.dispose();

    const crestMat = makeCanvasDecal('mat_scimitar_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.darkWood;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = pal.brass;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.52, h * 0.5, w * 0.28, 0.35 * Math.PI, 1.65 * Math.PI, false);
        ctx2d.arc(w * 0.60, h * 0.5, w * 0.21, 1.55 * Math.PI, 0.45 * Math.PI, true);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.66, h * 0.5, w * 0.08, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.34, metalness: 0.28 });
    mountSurfaceDecal('scimitar_ricasso_crest', ricasso, crestMat, [0.066 * S, 0.066 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
    });

    // 3. Chunky Curved Wooden Scimitar Blade, Laminated Spine & Carved Edge
    const bladeBaseY = guardY + 0.092 * S;
    const bLen = L.bladeLen;

    const bladePts = [
        [-0.042 * S, -0.025 * S],
        [-0.045 * S, 0.14 * bLen],
        [-0.058 * S, 0.34 * bLen],
        [-0.082 * S, 0.56 * bLen],
        [-0.118 * S, 0.76 * bLen],
        [-0.152 * S, 0.92 * bLen],
        [-0.118 * S, bLen],
        [-0.068 * S, 0.965 * bLen],
        [0.018 * S, 0.84 * bLen],
        [0.066 * S, 0.68 * bLen],
        [0.076 * S, 0.50 * bLen],
        [0.066 * S, 0.30 * bLen],
        [0.054 * S, 0.12 * bLen],
        [0.046 * S, -0.025 * S]
    ];
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, L.bladeThickX, 0.009 * S, {
        axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2
    }), 0.14);
    const bladeMesh = markNamedPart(makeMesh('scimitar_blade_body', bladeGeo, matWood));
    bladeMesh.position.set(0, bladeBaseY, 0);
    animGroup.add(bladeMesh);
    bladeGeo.dispose();

    const spinePts = [
        [-0.056 * S, -0.015 * S],
        [-0.060 * S, 0.15 * bLen],
        [-0.074 * S, 0.35 * bLen],
        [-0.098 * S, 0.56 * bLen],
        [-0.134 * S, 0.76 * bLen],
        [-0.164 * S, 0.90 * bLen],
        [-0.132 * S, 0.91 * bLen],
        [-0.098 * S, 0.75 * bLen],
        [-0.064 * S, 0.55 * bLen],
        [-0.040 * S, 0.34 * bLen],
        [-0.026 * S, 0.14 * bLen],
        [-0.024 * S, -0.015 * S]
    ];
    const spineGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spinePts, L.bladeThickX * 0.72, 0.006 * S, {
        axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
    }), 0.12);
    const spineMesh = markNamedPart(makeMesh('scimitar_blade_spine', spineGeo, matDarkWood));
    spineMesh.position.set(0, bladeBaseY, 0);
    animGroup.add(spineMesh);
    spineGeo.dispose();

    const edgePts = [
        [0.028 * S, 0.02 * bLen],
        [0.036 * S, 0.14 * bLen],
        [0.048 * S, 0.32 * bLen],
        [0.056 * S, 0.50 * bLen],
        [0.046 * S, 0.68 * bLen],
        [-0.002 * S, 0.83 * bLen],
        [-0.084 * S, 0.96 * bLen],
        [-0.114 * S, 0.992 * bLen],
        [-0.060 * S, 0.972 * bLen],
        [0.030 * S, 0.845 * bLen],
        [0.080 * S, 0.68 * bLen],
        [0.090 * S, 0.50 * bLen],
        [0.079 * S, 0.30 * bLen],
        [0.067 * S, 0.12 * bLen],
        [0.058 * S, 0.02 * bLen]
    ];
    const edgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(edgePts, L.bladeThickX * 0.38, 0.005 * S, {
        axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
    }), 0.16);
    const edgeMesh = markNamedPart(makeMesh('scimitar_blade_edge', edgeGeo, matEdgeWood));
    edgeMesh.position.set(0, bladeBaseY, 0);
    animGroup.add(edgeMesh);
    edgeGeo.dispose();

    for (const sx of [-1, 1]) {
        const fullerPts = [
            [sx * (L.bladeThickX * 0.49), bladeBaseY + 0.08 * bLen, -0.008 * S],
            [sx * (L.bladeThickX * 0.49), bladeBaseY + 0.30 * bLen, -0.016 * S],
            [sx * (L.bladeThickX * 0.49), bladeBaseY + 0.54 * bLen, -0.036 * S],
            [sx * (L.bladeThickX * 0.49), bladeBaseY + 0.74 * bLen, -0.068 * S]
        ];
        const fullerGeo = makeTaperedTube(fullerPts, [0.008 * S, 0.011 * S, 0.010 * S, 0.005 * S], 12, 6, {
            profile: 'd_trim', normalHint: [sx, 0, 0]
        });
        animGroup.add(makeMesh(`scimitar_blade_fuller_${sx > 0 ? 'l' : 'r'}`, fullerGeo, matDarkWood));
        fullerGeo.dispose();
    }

    // 4. Optional Riveted Brass Reinforcement Bands & Spine Brace (Structure Knob)
    if (hasBrassBands) {
        const bandSpecs = [
            { yFrac: 0.18, zSpine: -0.062 * S, zEdge: 0.070 * S, tiltX: 0.06 },
            { yFrac: 0.44, zSpine: -0.084 * S, zEdge: 0.088 * S, tiltX: 0.12 },
            { yFrac: 0.68, zSpine: -0.118 * S, zEdge: 0.078 * S, tiltX: 0.24 }
        ];
        const inlayGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
        for (const [idx, b] of bandSpecs.entries()) {
            const bandW = (b.zEdge - b.zSpine) + 0.018 * S;
            const zMid = (b.zSpine + b.zEdge) * 0.5;
            const yPos = bladeBaseY + b.yFrac * bLen;
            const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeThickX + 0.014 * S, 0.032 * S, bandW, 0.006 * S, 2, 2.4), 0.14);
            const bandMesh = markNamedPart(makeMesh(`scimitar_brass_band_${idx + 1}`, bandGeo, matBrass));
            bandMesh.position.set(0, yPos, zMid);
            bandMesh.rotation.x = b.tiltX;
            animGroup.add(bandMesh);
            bandGeo.dispose();

            for (const sx of [-1, 1]) {
                const bRiv = makeMesh(`band_rivet_${idx + 1}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matIron);
                bRiv.position.set(sx * (L.bladeThickX * 0.50 + 0.008 * S), yPos, zMid);
                animGroup.add(bRiv);
            }
        }

        const braceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeThickX * 0.86, 0.095 * S, 0.026 * S, 0.006 * S, 2, 2.4), 0.14);
        const spineBrace = markNamedPart(makeMesh('scimitar_spine_brace', braceGeo, matBrass));
        spineBrace.position.set(0, bladeBaseY + 0.82 * bLen, -0.140 * S);
        spineBrace.rotation.x = -0.34;
        animGroup.add(spineBrace);
        braceGeo.dispose();

        for (const [idx, yFrac] of [0.31, 0.56].entries()) {
            const zRune = idx === 0 ? -0.018 * S : -0.042 * S;
            for (const sx of [-1, 1]) {
                const rune = makeMesh(`scimitar_rune_inlay_${idx + 1}_${sx > 0 ? 'l' : 'r'}`, inlayGeo, matGem, false);
                rune.scale.set(0.45, 1.35, 1.0);
                rune.position.set(sx * (L.bladeThickX * 0.50 + 0.002 * S), bladeBaseY + yFrac * bLen, zRune);
                animGroup.add(rune);
            }
        }
        inlayGeo.dispose();
    }
    rivetGeo.dispose();

    // 5. Sockets & Analytical Physics Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, bladeBaseY + bLen, -0.118 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}