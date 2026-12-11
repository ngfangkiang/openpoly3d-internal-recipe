// Asset: giant_spoon | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center
export const meta = {
    id: 'giant_spoon',
    name: 'Grand Culinary Giant Spoon',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'spoon', 'ladle', 'culinary', 'comedy', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'golden_banquet', options: ['artisan_wood', 'royal_silver', 'golden_banquet'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 0.78, min: 0.58, max: 0.98, step: 0.08 },
        bowlWidth: { type: 'number', group: 'proportion', default: 0.36, min: 0.26, max: 0.48, step: 0.04 },
        hasChefRibbon: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Banquet Spoon', values: { finish: 'golden_banquet', accentColor: '', shaftLength: 0.78, bowlWidth: 0.36, hasChefRibbon: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Tavern Stirring Paddle', values: { finish: 'artisan_wood', accentColor: '', shaftLength: 0.58, bowlWidth: 0.26, hasChefRibbon: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Titan Soup Ladle', values: { finish: 'golden_banquet', accentColor: '', shaftLength: 0.98, bowlWidth: 0.48, hasChefRibbon: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Arcane Hearth Spoon', values: { finish: 'royal_silver', accentColor: '#00E5FF', shaftLength: 0.82, bowlWidth: 0.38, hasChefRibbon: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Heavy Skimmer Maul', values: { finish: 'royal_silver', accentColor: '#FF9E2C', shaftLength: 0.70, bowlWidth: 0.44, hasChefRibbon: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['giant_fork_halberd', 'iron_skillet_buckler', 'chef_toque_helm', 'steaming_stew_cauldron'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeLatheProfile, makeCurvedPatch,
        makeTaperedTube, makeFaceted, makeSkinnedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['artisan_wood', 'royal_silver', 'golden_banquet'], 'golden_banquet');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 0.58, 0.98, 0.78);
    const bowlWidth = clamp(options.bowlWidth, 0.26, 0.48, 0.36);
    const hasChefRibbon = options.hasChefRibbon !== undefined ? Boolean(options.hasChefRibbon) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ finish, accentColor, shaftLength, bowlWidth, hasChefRibbon, nightMode, scale: S });

    const rarityMap = { artisan_wood: 'rare', royal_silver: 'epic', golden_banquet: 'legendary' };
    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: rarityMap[finish] });

    const PALETTES = {
        artisan_wood: {
            bowl: '#9C6B3F', bowlRough: 0.72, bowlMetal: 0.04, bowlHdrMetal: 0.06,
            trim: '#D4A24C', core: '#3A414A', grip: '#5A3A22', ribbon: '#3B8C5A', glow: '#FF9E2C'
        },
        royal_silver: {
            bowl: '#DCE4EC', bowlRough: 0.22, bowlMetal: 0.56, bowlHdrMetal: 0.92,
            trim: '#8E99A8', core: '#2E3440', grip: '#4A3222', ribbon: '#2F6FD6', glow: '#00E5FF'
        },
        golden_banquet: {
            bowl: '#E2B454', bowlRough: 0.24, bowlMetal: 0.55, bowlHdrMetal: 0.90,
            trim: '#B8C4D0', core: '#343A46', grip: '#5A3A22', ribbon: '#C93B4B', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[finish] || PALETTES.golden_banquet;
    const glowHex = resolveHex(accentColor, pal.glow);

    const gripLen = 0.26 * S;
    const neckLen = shaftLength * 0.48 * S;
    const bowlW = bowlWidth * S;
    const bowlH = bowlWidth * 1.38 * S;
    const bolsterY = gripLen * 0.5 + 0.056 * S;
    const neckStartY = bolsterY + 0.032 * S;
    const neckTopY = neckStartY + neckLen;
    const bowlCenterY = neckTopY + bowlH * 0.42;

    const L = strictLayout({
        S, gripLen, rGrip: 0.026 * S,
        bolsterY, bolsterW: 0.24 * S, bolsterThickZ: 0.072 * S,
        neckStartY, neckLen, neckTopY,
        rNeckBot: 0.032 * S, rNeckMid: 0.023 * S, rNeckTop: 0.036 * S,
        bowlW, bowlH, bowlThick: 0.034 * S, bowlCurv: 0.078 * S,
        bowlCenterY, bowlTopY: bowlCenterY + bowlH * 0.52,
        rRim: 0.017 * S, rMedallion: Math.min(bowlW * 0.24, 0.088 * S),
        rRivet: 0.011 * S, rLoop: 0.036 * S, rStud: 0.013 * S
    });

    const matBowl = makeMat('mat_spoon_bowl', 'primary_surface', {
        color: pal.bowl, roughness: pal.bowlRough, metalness: pal.bowlMetal,
        hdrMetalness: pal.bowlHdrMetal, microKind: finish === 'artisan_wood' ? 'wood' : 'metal',
        weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_spoon_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matCore = makeMat('mat_spoon_core', 'metal_hardware', {
        color: pal.core, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.82
    });
    const matGrip = makeMat('mat_spoon_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matRibbon = makeMat('mat_spoon_ribbon', 'cloth_accent', {
        color: pal.ribbon, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_spoon_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
        const p = PALETTES[applied.finish] || PALETTES.golden_banquet;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_spoon_bowl) {
            matByName.mat_spoon_bowl.color.set(p.bowl);
            setBasePbr(matByName.mat_spoon_bowl, { roughness: p.bowlRough, metalness: p.bowlMetal, hdrMetalness: p.bowlHdrMetal });
        }
        if (matByName.mat_spoon_trim) matByName.mat_spoon_trim.color.set(p.trim);
        if (matByName.mat_spoon_core) matByName.mat_spoon_core.color.set(p.core);
        if (matByName.mat_spoon_grip) matByName.mat_spoon_grip.color.set(p.grip);
        if (matByName.mat_spoon_ribbon) matByName.mat_spoon_ribbon.color.set(p.ribbon);
        if (matByName.mat_spoon_gem) {
            matByName.mat_spoon_gem.color.set(g);
            setDayEmissive(matByName.mat_spoon_gem, g, 0.35);
            setNightEmissive(matByName.mat_spoon_gem, g, 1.45);
        }
    });

    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matTrim, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'spoon_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const loopGeo = new THREE.TorusGeometry(L.rLoop, 0.011 * S, 8, 16);
    const pommelLoop = markNamedPart(makeMesh('spoon_pommel_loop', loopGeo, matCore));
    pommelLoop.position.set(0, gripRes.pommelBottomY - L.rLoop * 0.65, 0);
    animGroup.add(pommelLoop);
    loopGeo.dispose();

    const bw = L.bolsterW * 0.5;
    const bolsterGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-bw, 0.018 * S], [-bw * 0.72, -0.024 * S], [0, -0.036 * S],
        [bw * 0.72, -0.024 * S], [bw, 0.018 * S], [bw * 0.82, 0.044 * S],
        [bw * 0.34, 0.032 * S], [0, 0.048 * S], [-bw * 0.34, 0.032 * S], [-bw * 0.82, 0.044 * S]
    ], L.bolsterThickZ, 0.011 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.14);
    const bolsterMesh = markNamedPart(makeMesh('spoon_bolster_guard', bolsterGeo, matTrim));
    bolsterMesh.position.set(0, L.bolsterY, 0);
    animGroup.add(bolsterMesh);
    bolsterGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sx of [-1, 1]) {
        const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.052 * S, L.bolsterThickZ * 0.84, 0.012 * S, 2, 2.5));
        const cap = makeMesh(`spoon_bolster_cap_${sx > 0 ? 'l' : 'r'}`, capGeo, matCore);
        cap.position.set(sx * (bw - 0.008 * S), L.bolsterY + 0.014 * S, 0);
        animGroup.add(cap);
        capGeo.dispose();
        for (const sz of [-1, 1]) {
            const riv = makeMesh(`spoon_bolster_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBowl);
            riv.position.set(sx * bw * 0.54, L.bolsterY + 0.006 * S, sz * (L.bolsterThickZ * 0.50));
            animGroup.add(riv);
        }
    }

    const bezelGeo = new THREE.TorusGeometry(0.038 * S, 0.009 * S, 8, 16);
    const coreBezel = makeMesh('spoon_core_bezel', bezelGeo, matCore);
    coreBezel.position.set(0, L.bolsterY + 0.006 * S, L.bolsterThickZ * 0.44);
    animGroup.add(coreBezel);
    bezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.bolsterY + 0.006 * S, L.bolsterThickZ * 0.48], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)), 0.12);
    corePivot.add(makeMesh('spoon_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    const neckGeo = makeLatheProfile([
        [0, 0],
        [L.rNeckBot * 1.15, 0],
        [L.rNeckBot * 1.05, L.neckLen * 0.14],
        [L.rNeckMid, L.neckLen * 0.48],
        [L.rNeckMid * 1.08, L.neckLen * 0.78],
        [L.rNeckTop * 1.18, L.neckLen * 0.96],
        [L.rNeckTop * 1.24, L.neckLen + 0.04 * S],
        [0, L.neckLen + 0.04 * S]
    ], 14, [1.22, 1.0, 0.86]);
    const neckMesh = markNamedPart(makeMesh('spoon_neck_shaft', neckGeo, matBowl));
    neckMesh.position.set(0, L.neckStartY - 0.016 * S, 0);
    animGroup.add(neckMesh);
    neckGeo.dispose();

    for (const [idx, frac] of [[0, 0.18], [1, 0.82]]) {
        const ringGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rNeckBot * 2.8, 0.030 * S, L.rNeckBot * 2.2, 0.009 * S, 2, 2.5));
        const collar = makeMesh(`spoon_neck_collar_${idx}`, ringGeo, matTrim);
        collar.position.set(0, L.neckStartY + L.neckLen * frac, 0);
        animGroup.add(collar);
        ringGeo.dispose();
    }

    for (const sx of [-1, 1]) {
        const splintGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, L.neckLen * 0.62, 0.028 * S, 0.006 * S, 2, 2.4));
        const splint = makeMesh(`spoon_neck_splint_${sx > 0 ? 'l' : 'r'}`, splintGeo, matCore);
        splint.position.set(sx * (L.rNeckMid * 1.18), L.neckStartY + L.neckLen * 0.50, 0);
        animGroup.add(splint);
        splintGeo.dispose();
    }

    const bowlGeo = bakeConvexEdgeHighlight(makeCurvedPatch(L.bowlW, L.bowlH, L.bowlThick, L.bowlCurv, L.bowlCurv, {
        segX: 16, segY: 20, oval: 0.92
    }), 0.14);
    bowlGeo.computeBoundingBox();
    const bBox = bowlGeo.boundingBox;
    const bowlShiftZ = (bBox.max.z + bBox.min.z) * 0.5;
    const bowlMesh = markNamedPart(makeMesh('spoon_bowl_main', bowlGeo, matBowl));
    bowlMesh.rotation.y = Math.PI;
    bowlMesh.position.set(0, L.bowlCenterY, bowlShiftZ);
    animGroup.add(bowlMesh);
    bowlGeo.dispose();

    const bowlBackZ = bowlShiftZ - bBox.max.z;
    const bowlFrontRimZ = bowlShiftZ - bBox.min.z - L.bowlThick * 0.45;
    const rimRx = (bBox.max.x - bBox.min.x) * 0.485;
    const rimRy = (bBox.max.y - bBox.min.y) * 0.485;

    const rimPts = [];
    const rimSteps = 28;
    for (let i = 0; i < rimSteps; i++) {
        const ang = (i / rimSteps) * Math.PI * 2;
        rimPts.push([Math.cos(ang) * rimRx, L.bowlCenterY + Math.sin(ang) * rimRy, bowlFrontRimZ]);
    }
    const rimGeo = bakeConvexEdgeHighlight(makeTaperedTube(rimPts, L.rRim, rimSteps, 8, {
        closed: true, profile: 'round'
    }), 0.12);
    const rimMesh = markNamedPart(makeMesh('spoon_bowl_rim', rimGeo, matTrim));
    animGroup.add(rimMesh);
    rimGeo.dispose();

    const studGeo = new THREE.SphereGeometry(L.rStud, 8, 6);
    const studAngles = [Math.PI * 0.25, Math.PI * 0.50, Math.PI * 0.75, -Math.PI * 0.18, -Math.PI * 0.82];
    for (const [idx, ang] of studAngles.entries()) {
        const stud = makeMesh(`spoon_rim_stud_${idx}`, studGeo, matCore);
        stud.position.set(Math.cos(ang) * rimRx, L.bowlCenterY + Math.sin(ang) * rimRy, bowlFrontRimZ + L.rRim * 0.55);
        animGroup.add(stud);
    }
    studGeo.dispose();

    for (const sx of [-1, 1]) {
        const gussetGeo = bakeConvexEdgeHighlight(makeTaperedTube([
            [sx * L.rNeckTop * 0.85, L.neckTopY - 0.035 * S, 0],
            [sx * rimRx * 0.48, L.bowlCenterY - rimRy * 0.86, bowlFrontRimZ * 0.55],
            [sx * rimRx * 0.68, L.bowlCenterY - rimRy * 0.68, bowlFrontRimZ]
        ], [0.018 * S, 0.016 * S, 0.014 * S], 10, 8, { profile: 'strap', aspect: 0.65 }), 0.12);
        animGroup.add(makeMesh(`spoon_shoulder_gusset_${sx > 0 ? 'l' : 'r'}`, gussetGeo, matTrim));
        gussetGeo.dispose();
    }

    const tangH = L.bowlH * 0.62;
    const tangGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.036 * S, 0], [0.036 * S, 0], [0.022 * S, tangH * 0.78], [0, tangH], [-0.022 * S, tangH * 0.78]
    ], 0.028 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.12);
    const tangMesh = markNamedPart(makeMesh('spoon_dorsal_tang', tangGeo, matCore));
    tangMesh.position.set(0, L.neckTopY - 0.02 * S, bowlBackZ + 0.016 * S);
    animGroup.add(tangMesh);
    tangGeo.dispose();

    const medGeo = makeLatheProfile([
        [0, 0], [L.rMedallion, 0], [L.rMedallion * 1.04, 0.012 * S],
        [L.rMedallion * 0.94, 0.024 * S], [0, 0.024 * S]
    ], 18);
    medGeo.rotateX(-Math.PI * 0.5);
    const medMesh = markNamedPart(makeMesh('spoon_dorsal_medallion', medGeo, matTrim));
    medMesh.position.set(0, L.bowlCenterY, bowlBackZ + 0.014 * S);
    animGroup.add(medMesh);
    medGeo.dispose();

    const crestMat = makeCanvasDecal('mat_spoon_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.30, h * 0.64);
        ctx2d.lineTo(w * 0.24, h * 0.34);
        ctx2d.lineTo(w * 0.39, h * 0.48);
        ctx2d.lineTo(w * 0.50, h * 0.24);
        ctx2d.lineTo(w * 0.61, h * 0.48);
        ctx2d.lineTo(w * 0.76, h * 0.34);
        ctx2d.lineTo(w * 0.70, h * 0.64);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillRect(w * 0.30, h * 0.68, w * 0.40, h * 0.08);
    }, {
        width: 256, height: 256, roughness: 0.28, metalness: 0.28, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });
    mountSurfaceDecal('spoon_dorsal_crest_decal', medMesh, crestMat, [L.rMedallion * 1.66, L.rMedallion * 1.66], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    for (const [idx, dy] of [[0, -L.bowlH * 0.32], [1, L.bowlH * 0.24], [2, L.bowlH * 0.36]]) {
        const driv = makeMesh(`spoon_dorsal_rivet_${idx}`, rivetGeo, matTrim);
        driv.position.set(0, L.bowlCenterY + dy, bowlBackZ + 0.006 * S);
        animGroup.add(driv);
    }
    rivetGeo.dispose();

    if (hasChefRibbon) {
        const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.024 * S, 0.028 * S, 0.007 * S, 2, 2.5));
        const clasp = makeMesh('spoon_ribbon_clasp', claspGeo, matTrim);
        clasp.position.set(0, gripRes.pommelBottomY - L.rLoop * 1.48, 0);
        animGroup.add(clasp);
        claspGeo.dispose();

        const beadGeo = new THREE.SphereGeometry(0.016 * S, 10, 8);
        const bead = makeMesh('spoon_ribbon_bead', beadGeo, matGem, false);
        bead.position.set(0, gripRes.pommelBottomY - L.rLoop * 1.72, 0);
        animGroup.add(bead);
        beadGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - L.rLoop * 1.76, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const ribbon = makeSkinnedTube('spoon_chef_ribbon', [
            [0, 0, 0], [0.010 * S, -0.072 * S, -0.012 * S], [0.018 * S, -0.148 * S, -0.018 * S]
        ], [0.018 * S, 0.026 * S, 0.010 * S], matRibbon, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
        });
        for (const b of ribbon.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.095 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.bowlTopY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_giant_spoon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}