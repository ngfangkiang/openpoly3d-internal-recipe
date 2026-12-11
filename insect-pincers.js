// Asset: insect_pincers | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl-chibi articulated chitin insect pincers melee weapon with venom core & serrated fangs.
// Rig: handheld_showcase (grip-center, +Y tip, ±Z pincer plane) | 5-layer hero anatomy.

export const meta = {
    id: 'insect_pincers',
    name: 'Insect Pincers',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'articulated_pincers', 'energy_core'],
    sceneTags: ['weapon', 'pincers', 'insect', 'chitin', 'mandible', 'claw', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pincerLength: { type: 'number', group: 'proportion', default: 0.72, min: 0.54, max: 0.92, step: 0.06 },
        jawSpread: { type: 'number', group: 'proportion', default: 0.34, min: 0.22, max: 0.46, step: 0.04 },
        hasBarbedSpurs: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Stag Pincers', values: { rarity: 'epic', accentColor: '', pincerLength: 0.72, jawSpread: 0.34, hasBarbedSpurs: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Mantis Snap-Claws', values: { rarity: 'rare', accentColor: '', pincerLength: 0.54, jawSpread: 0.22, hasBarbedSpurs: false, nightMode: false, scale: 0.86 } },
        grand_max: { label: 'Titan Scarab Shears', values: { rarity: 'legendary', accentColor: '', pincerLength: 0.92, jawSpread: 0.46, hasBarbedSpurs: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Venom Glow Mandibles', values: { rarity: 'epic', accentColor: '#00E5FF', pincerLength: 0.76, jawSpread: 0.36, hasBarbedSpurs: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide Horn Breakers', values: { rarity: 'legendary', accentColor: '#FF9E2C', pincerLength: 0.66, jawSpread: 0.44, hasBarbedSpurs: false, nightMode: false, scale: 1.04 } }
    },
    relatedAssets: ['stag_beetle_shield', 'chitin_mantis_blade', 'venom_elixir_flask', 'carapace_pauldrons'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, makeOffsetGroup,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeFaceted, makeSkinnedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pincerLength = clamp(options.pincerLength, 0.54, 0.92, 0.72);
    const jawSpread = clamp(options.jawSpread, 0.22, 0.46, 0.34);
    const hasBarbedSpurs = options.hasBarbedSpurs !== undefined ? Boolean(options.hasBarbedSpurs) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, pincerLength, jawSpread, hasBarbedSpurs, nightMode, scale: S });

    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { chitin: '#2E6F52', carapace: '#1E332B', horn: '#D8CBA8', brass: '#9AA8B8', grip: '#4A3222', tassel: '#3B8C5A', glow: '#39FF88' },
        epic: { chitin: '#3F346B', carapace: '#221E36', horn: '#E2D2B0', brass: '#D4A24C', grip: '#4A2F24', tassel: '#8E5AD6', glow: '#A371F7' },
        legendary: { chitin: '#8C2832', carapace: '#2B1B20', horn: '#F0DEC0', brass: '#E2B24E', grip: '#5A3A22', tassel: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.24 * S,
        rGrip: 0.025 * S,
        guardW: (0.28 + jawSpread * 0.22) * S,
        guardH: 0.088 * S,
        guardThickX: 0.072 * S,
        housingW: 0.185 * S,
        housingH: 0.105 * S,
        housingThickX: 0.082 * S,
        hingeZ: 0.064 * S,
        pincerLen: pincerLength * S,
        pincerThickX: 0.056 * S,
        jawBow: (0.095 + jawSpread * 0.16) * S,
        openAngleRad: (jawSpread - 0.22) * 0.45,
        rCondyle: 0.032 * S,
        rCoreGem: 0.040 * S,
        rRivet: 0.011 * S
    });

    const matChitin = makeMat('mat_pincer_chitin', 'primary_surface', {
        color: pal.chitin, roughness: 0.26, metalness: 0.32, hdrMetalness: 0.62,
        hdrClearcoat: 0.82, hdrClearcoatRoughness: 0.16, microKind: 'scales', aoMode: 'warm'
    });
    const matCarapace = makeMat('mat_pincer_carapace', 'secondary_trim', {
        color: pal.carapace, roughness: 0.56, metalness: 0.18, hdrMetalness: 0.36, microKind: 'horn_bone'
    });
    const matHorn = makeMat('mat_pincer_horn', 'metal_hardware', {
        color: pal.horn, roughness: 0.28, metalness: 0.46, hdrMetalness: 0.72, microKind: 'horn_bone'
    });
    const matBrass = makeMat('mat_pincer_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGrip = makeMat('mat_pincer_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matTassel = makeMat('mat_pincer_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matVenom = makeMat('mat_pincer_venom', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pincer_chitin) matByName.mat_pincer_chitin.color.set(p.chitin);
        if (matByName.mat_pincer_carapace) matByName.mat_pincer_carapace.color.set(p.carapace);
        if (matByName.mat_pincer_horn) matByName.mat_pincer_horn.color.set(p.horn);
        if (matByName.mat_pincer_brass) matByName.mat_pincer_brass.color.set(p.brass);
        if (matByName.mat_pincer_tassel) matByName.mat_pincer_tassel.color.set(p.tassel);
        if (matByName.mat_pincer_venom) {
            matByName.mat_pincer_venom.color.set(g);
            setDayEmissive(matByName.mat_pincer_venom, g, 0.35);
            setNightEmissive(matByName.mat_pincer_venom, g, 1.45);
        }
    });

    // Layer 1: Ergonomic sculpted grip + chitinous pommel cap
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matBrass, gem: matVenom }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const pommelCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.048 * S], [0.018 * S, -0.036 * S], [0.036 * S, -0.010 * S],
        [0.032 * S, 0.012 * S], [0, 0.014 * S]
    ], 12));
    const pommelCap = markNamedPart(makeMesh('pincer_pommel_cap', pommelCapGeo, matChitin));
    pommelCap.position.set(0, gripRes.pommelBottomY - 0.008 * S, 0);
    animGroup.add(pommelCap);
    pommelCapGeo.dispose();

    // Layer 2: Beetle-pronotum knuckle guard & mandible hinge housing
    const guardY = gripRes.topY + 0.024 * S;
    const hw = L.guardW * 0.5;
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, 0.032 * S], [-hw * 0.68, -0.026 * S], [0, -0.044 * S],
        [hw * 0.68, -0.026 * S], [hw, 0.032 * S], [hw * 0.86, 0.062 * S],
        [hw * 0.38, 0.038 * S], [0, 0.056 * S], [-hw * 0.38, 0.038 * S], [-hw * 0.86, 0.062 * S]
    ], L.guardThickX, 0.012 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.14);
    const guardMesh = markNamedPart(makeMesh('pincer_pronotum_guard', guardGeo, matChitin));
    guardMesh.position.set(0, guardY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const housingY = guardY + 0.072 * S;
    const housingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.housingThickX, L.housingH, L.housingW, 0.016 * S, 2, 2.45));
    const housingMesh = markNamedPart(makeMesh('pincer_hinge_housing', housingGeo, matCarapace));
    housingMesh.position.set(0, housingY, 0);
    animGroup.add(housingMesh);
    housingGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sz of [-1, 1]) {
        const guardTip = makeMesh(`guard_horn_cap_${sz > 0 ? 'f' : 'b'}`, bakeConvexEdgeHighlight(
            makeRoundedBox(L.guardThickX * 0.78, 0.046 * S, 0.048 * S, 0.012 * S, 2, 2.45)
        ), matBrass);
        guardTip.position.set(0, guardY + 0.034 * S, sz * (hw - 0.010 * S));
        animGroup.add(guardTip);

        for (const sx of [-1, 1]) {
            const riv = makeMesh(`guard_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
            riv.position.set(sx * (L.guardThickX * 0.50), guardY + 0.010 * S, sz * (hw * 0.58));
            animGroup.add(riv);
        }
    }
    for (const sx of [-1, 1]) {
        const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, L.housingH * 0.72, L.housingW * 0.64, 0.006 * S, 2, 2.4));
        const cheek = makeMesh(`housing_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matBrass);
        cheek.position.set(sx * (L.housingThickX * 0.50 + 0.004 * S), housingY, 0);
        animGroup.add(cheek);
        cheekGeo.dispose();
    }
    rivetGeo.dispose();

    const crestMat = makeCanvasDecal('mat_pincer_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.carapace;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.16);
        ctx2d.lineTo(w * 0.76, h * 0.44);
        ctx2d.lineTo(w * 0.62, h * 0.84);
        ctx2d.lineTo(w * 0.38, h * 0.84);
        ctx2d.lineTo(w * 0.24, h * 0.44);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.strokeStyle = pal.horn;
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.32, h * 0.36);
        ctx2d.quadraticCurveTo(w * 0.5, h * 0.12, w * 0.68, h * 0.36);
        ctx2d.stroke();
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.28 });
    mountSurfaceDecal('housing_crest_l', housingMesh, crestMat, [0.068 * S, 0.068 * S], { face: '+x', surfaceOffset: 0.016 * S, parent: animGroup });
    mountSurfaceDecal('housing_crest_r', housingMesh, crestMat, [0.068 * S, 0.068 * S], { face: '-x', surfaceOffset: 0.016 * S, parent: animGroup });

    // Layer 3: Venom / Amber Energy Core nestled between pincer hinges
    const coreY = housingY + L.housingH * 0.5 + 0.036 * S;
    const coreBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.016 * S], [0.034 * S, -0.016 * S], [0.042 * S, 0.008 * S],
        [0.028 * S, 0.016 * S], [0, 0.010 * S]
    ], 12));
    const coreBase = makeMesh('venom_core_cradle', coreBaseGeo, matBrass);
    coreBase.position.set(0, housingY + L.housingH * 0.5, 0);
    animGroup.add(coreBase);
    coreBaseGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, coreY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCoreGem, 0)));
    corePivot.add(makeMesh('pincer_venom_core', gemGeo, matVenom, false));
    gemGeo.dispose();

    // Layer 4: Twin Articulated Curved Insect Pincers (+Z front & -Z rear)
    const hingeY = housingY + L.housingH * 0.36;
    const pL = L.pincerLen;
    const bow = L.jawBow;
    const basePts = [
        [0.046 * S, -0.016 * S],
        [bow * 0.90, pL * 0.22],
        [bow * 1.14, pL * 0.48],
        [bow * 0.86, pL * 0.75],
        [-0.024 * S, pL],
        [bow * 0.28, pL * 0.78],
        [bow * 0.52, pL * 0.48],
        [bow * 0.34, pL * 0.20],
        [-0.030 * S, -0.016 * S]
    ];

    const fangLargeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.018 * S, 0], [0.012 * S, 0.034 * S], [0.004 * S, 0.056 * S], [0, 0.062 * S]
    ], 10));
    const fangSmallGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.013 * S, 0], [0.008 * S, 0.024 * S], [0, 0.044 * S]
    ], 8));
    const condyleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pincerThickX * 1.18, 0.062 * S, 0.068 * S, 0.018 * S, 2, 2.5));
    const boltGeo = new THREE.CylinderGeometry(0.013 * S, 0.013 * S, L.pincerThickX * 1.32, 8);
    boltGeo.rotateZ(Math.PI * 0.5);

    for (const [sideTag, sz] of [['front', 1], ['rear', -1]]) {
        const pivotName = `pincer_${sideTag}_pivot`;
        const limits = sz > 0 ? { x: [-24, 18] } : { x: [-18, 24] };
        const jawPivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [0, hingeY, sz * L.hingeZ], {
            role: 'jaw_hinge', order: 'XYZ', axes: ['x'], limitsDeg: limits
        }));
        const jawHost = makeOffsetGroup(jawPivot, `pincer_${sideTag}_offset`, { rot: [sz * L.openAngleRad, 0, 0] });

        const condyle = makeMesh(`pincer_condyle_${sideTag}`, condyleGeo, matCarapace);
        condyle.position.set(0, -0.004 * S, 0);
        jawHost.add(condyle);

        const hingeBolt = makeMesh(`pincer_hinge_bolt_${sideTag}`, boltGeo, matBrass);
        hingeBolt.position.set(0, -0.004 * S, 0);
        jawHost.add(hingeBolt);

        const pts2D = sz > 0 ? basePts : basePts.map(([u, v]) => [-u, v]).reverse();
        const mandibleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pts2D, L.pincerThickX, 0.012 * S, {
            axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
        }), 0.16);
        jawHost.add(markNamedPart(makeMesh(`pincer_mandible_${sideTag}`, mandibleGeo, matChitin)));
        mandibleGeo.dispose();

        const spinePts = [
            [0, 0.015 * S, sz * (0.044 * S)],
            [0, pL * 0.24, sz * (bow * 0.94)],
            [0, pL * 0.50, sz * (bow * 1.15)],
            [0, pL * 0.76, sz * (bow * 0.84)],
            [0, pL * 0.94, sz * (0.018 * S)]
        ];
        const spineGeo = makeTaperedTube(spinePts, [0.022 * S, 0.026 * S, 0.022 * S, 0.016 * S, 0.007 * S], 14, 8, {
            profile: 'd_trim', normalHint: [0, 0, sz]
        });
        jawHost.add(makeMesh(`pincer_dorsal_ridge_${sideTag}`, spineGeo, matCarapace));
        spineGeo.dispose();

        const venomVeinPts = [
            [0, 0.030 * S, sz * (0.022 * S)],
            [0, pL * 0.24, sz * (bow * 0.54)],
            [0, pL * 0.48, sz * (bow * 0.74)],
            [0, pL * 0.70, sz * (bow * 0.52)]
        ];
        for (const sx of [-1, 1]) {
            const veinGeo = makeTaperedTube(
                venomVeinPts.map(([x, y, z]) => [sx * (L.pincerThickX * 0.50), y, z]),
                [0.008 * S, 0.009 * S, 0.007 * S, 0.004 * S], 10, 6, { profile: 'round' }
            );
            jawHost.add(makeMesh(`pincer_venom_vein_${sideTag}_${sx > 0 ? 'l' : 'r'}`, veinGeo, matVenom, false));
            veinGeo.dispose();
        }

        // Primary inner serrated fangs (always present)
        for (const [fi, frac, zBias] of [[1, 0.26, 0.36], [2, 0.52, 0.50]]) {
            const fang = makeMesh(`pincer_primary_fang_${sideTag}_${fi}`, fangLargeGeo, matHorn);
            fang.position.set(0, pL * frac, sz * (bow * zBias));
            fang.rotation.x = sz > 0 ? (-Math.PI * 0.5 + 0.26) : (Math.PI * 0.5 - 0.26);
            jawHost.add(fang);
        }

        // Layer 5: Optional secondary serrated fangs & swept outer carapace spurs
        if (hasBarbedSpurs) {
            for (const [si, frac, zBias] of [[1, 0.38, 0.44], [2, 0.66, 0.38], [3, 0.80, 0.24]]) {
                const tooth = makeMesh(`pincer_serration_${sideTag}_${si}`, fangSmallGeo, matHorn);
                tooth.position.set(0, pL * frac, sz * (bow * zBias));
                tooth.rotation.x = sz > 0 ? (-Math.PI * 0.5 + 0.32) : (Math.PI * 0.5 - 0.32);
                jawHost.add(tooth);
            }

            const spurPts = [
                [0, pL * 0.42, sz * (bow * 1.06)],
                [0, pL * 0.50, sz * (bow * 1.32)],
                [0, pL * 0.60, sz * (bow * 1.44)]
            ];
            const spurGeo = bakeConvexEdgeHighlight(makeTaperedTube(spurPts, [0.020 * S, 0.013 * S, 0.003 * S], 8, 7, { profile: 'round' }));
            jawHost.add(makeMesh(`pincer_outer_spur_${sideTag}`, spurGeo, matHorn));
            spurGeo.dispose();
        }
    }
    fangLargeGeo.dispose();
    fangSmallGeo.dispose();
    condyleGeo.dispose();
    boltGeo.dispose();

    if (hasBarbedSpurs) {
        const ringGeo = new THREE.TorusGeometry(0.020 * S, 0.0055 * S, 6, 12);
        const pommelRing = makeMesh('pincer_pommel_ring', ringGeo, matBrass);
        pommelRing.position.set(0, gripRes.pommelBottomY - 0.056 * S, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.062 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('pincer_pommel_cord', [
            [0, 0, 0], [0.008 * S, -0.065 * S, -0.010 * S], [0.014 * S, -0.135 * S, -0.016 * S]
        ], [0.015 * S, 0.022 * S, 0.007 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    const tipY = hingeY + pL * Math.cos(L.openAngleRad);
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_insect_pincers_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}