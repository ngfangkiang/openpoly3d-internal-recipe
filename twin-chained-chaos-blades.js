// Asset: twin_chained_chaos_blades | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center
// Sculpted recurved volcanic chaos blades linked by an interlocking forged iron catenary chain.

export const meta = {
    id: 'twin_chained_chaos_blades',
    name: 'Twin Chained Chaos Blades',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.68, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'dual_wield_linked', 'energy_core'],
    sceneTags: ['weapon', 'blades', 'chaos', 'volcanic', 'chains', 'mythic', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.76, min: 0.58, max: 0.94, step: 0.06 },
        guardWidth: { type: 'number', group: 'proportion', default: 0.24, min: 0.18, max: 0.32, step: 0.02 },
        twinPair: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Volcanic Chaos Pair', values: { rarity: 'legendary', accentColor: '', bladeLength: 0.76, guardWidth: 0.24, twinPair: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Single Chaos Cleaver', values: { rarity: 'rare', accentColor: '', bladeLength: 0.58, guardWidth: 0.18, twinPair: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Titan Ember Blades', values: { rarity: 'legendary', accentColor: '', bladeLength: 0.94, guardWidth: 0.32, twinPair: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Molten Nightfury', values: { rarity: 'epic', accentColor: '#FF4500', bladeLength: 0.82, guardWidth: 0.24, twinPair: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Abyssal Twin Fangs', values: { rarity: 'epic', accentColor: '#D938FF', bladeLength: 0.70, guardWidth: 0.30, twinPair: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['spartan_chaos_warrior', 'volcanic_aegis_shield', 'forged_chain_bracers', 'ember_runestone_pedestal'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeFaceted, makeSkinnedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.58, 0.94, 0.76);
    const guardWidth = clamp(options.guardWidth, 0.18, 0.32, 0.24);
    const twinPair = options.twinPair !== undefined ? Boolean(options.twinPair) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bladeLength, guardWidth, twinPair, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { blade: '#9BA8B8', guard: '#B58442', core: '#2E3440', chain: '#464D58', grip: '#4A3426', wrap: '#2D5A88', glow: '#00D4FF' },
        epic: { blade: '#4B5263', guard: '#9A7848', core: '#20242E', chain: '#353A45', grip: '#3A262E', wrap: '#5A2444', glow: '#D938FF' },
        legendary: { blade: '#5A616E', guard: '#C98A3C', core: '#24272E', chain: '#383D46', grip: '#4E3122', wrap: '#8C2323', glow: '#FF5A1F' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.22 * S,
        rGrip: 0.024 * S,
        guardW: guardWidth * S,
        guardThickX: 0.062 * S,
        bladeLen: bladeLength * S,
        bladeThickX: 0.044 * S,
        rPommel: 0.024 * S,
        rPommelTube: 0.007 * S,
        rLink: 0.023 * S,
        rLinkTube: 0.0065 * S,
        twinOffsetX: -0.34 * S,
        twinOffsetZ: -0.05 * S,
        chainSag: 0.16 * S,
        twinPair: twinPair ? 1 : 0
    });

    const matBlade = makeMat('mat_chaos_blade', 'metal_hardware', {
        color: pal.blade, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92,
        weathering: roleProfile.weatheringPreset
    });
    const matGuard = makeMat('mat_chaos_guard', 'metal_hardware', {
        color: pal.guard, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matCore = makeMat('mat_chaos_core', 'metal_hardware', {
        color: pal.core, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.82
    });
    const matChain = makeMat('mat_chaos_chain', 'metal_hardware', {
        color: pal.chain, roughness: 0.46, metalness: 0.52, hdrMetalness: 0.84
    });
    const matGrip = makeMat('mat_chaos_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matWrap = makeMat('mat_chaos_wrap', 'cloth_accent', {
        color: pal.wrap, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matEmber = makeMat('mat_chaos_ember', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_chaos_blade) matByName.mat_chaos_blade.color.set(p.blade);
        if (matByName.mat_chaos_guard) matByName.mat_chaos_guard.color.set(p.guard);
        if (matByName.mat_chaos_core) matByName.mat_chaos_core.color.set(p.core);
        if (matByName.mat_chaos_chain) matByName.mat_chaos_chain.color.set(p.chain);
        if (matByName.mat_chaos_grip) matByName.mat_chaos_grip.color.set(p.grip);
        if (matByName.mat_chaos_wrap) matByName.mat_chaos_wrap.color.set(p.wrap);
        if (matByName.mat_chaos_ember) {
            matByName.mat_chaos_ember.color.set(g);
            setDayEmissive(matByName.mat_chaos_ember, g, 0.38);
            setNightEmissive(matByName.mat_chaos_ember, g, 1.55);
        }
    });

    const crestMat = makeCanvasDecal('mat_chaos_sigil', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.guard;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.24, h * 0.78);
        ctx2d.lineTo(w * 0.50, h * 0.20);
        ctx2d.lineTo(w * 0.76, h * 0.78);
        ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.30, h * 0.56);
        ctx2d.lineTo(w * 0.70, h * 0.56);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.50, h * 0.36, w * 0.08, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 256, height: 256, roughness: 0.30, metalness: 0.28,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.9 : 0.2,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.2,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.9,
        nightUseAccent: true
    });

    const bl = L.bladeLen;
    const hw = L.guardW * 0.5;
    const bladePts2D = [
        [0.050 * S, 0],
        [0.078 * S, bl * 0.14],
        [0.064 * S, bl * 0.22],
        [0.118 * S, bl * 0.36],
        [0.082 * S, bl * 0.48],
        [0.146 * S, bl * 0.62],
        [0.168 * S, bl * 0.78],
        [0.132 * S, bl * 0.92],
        [0.082 * S, bl],
        [0.012 * S, bl * 0.90],
        [-0.048 * S, bl * 0.76],
        [-0.088 * S, bl * 0.68],
        [-0.062 * S, bl * 0.56],
        [-0.072 * S, bl * 0.34],
        [-0.056 * S, bl * 0.12],
        [-0.046 * S, 0]
    ];
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts2D, L.bladeThickX, 0.011 * S, {
        axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
    }), 0.15);

    const spinePts2D = [
        [-0.022 * S, 0.02 * S],
        [-0.032 * S, bl * 0.36],
        [-0.020 * S, bl * 0.64],
        [-0.058 * S, bl * 0.70],
        [-0.084 * S, bl * 0.66],
        [-0.060 * S, bl * 0.54],
        [-0.068 * S, bl * 0.32],
        [-0.052 * S, 0.02 * S]
    ];
    const spineGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spinePts2D, L.bladeThickX * 1.18, 0.007 * S, {
        axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2
    }), 0.12);

    const guardPts2D = [
        [-hw, 0.034 * S],
        [-hw * 0.76, -0.026 * S],
        [-hw * 0.36, -0.042 * S],
        [0, -0.048 * S],
        [hw * 0.36, -0.042 * S],
        [hw * 0.76, -0.026 * S],
        [hw, 0.034 * S],
        [hw * 0.88, 0.068 * S],
        [hw * 0.42, 0.036 * S],
        [0, 0.054 * S],
        [-hw * 0.42, 0.036 * S],
        [-hw * 0.88, 0.068 * S]
    ];
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(guardPts2D, L.guardThickX, 0.011 * S, {
        axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
    }), 0.14);

    const ricassoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.88, 0.095 * S, 0.128 * S, 0.012 * S, 2, 2.5));
    const hornCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.72, 0.044 * S, 0.042 * S, 0.011 * S, 2, 2.5));
    const fullerBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, bl * 0.48, 0.032 * S, 0.004 * S, 2, 2.4));
    const veinMainGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.008 * S, bl * 0.40, 0.014 * S, 0.003 * S, 2, 2.4));
    const veinBranchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.008 * S, bl * 0.18, 0.012 * S, 0.003 * S, 2, 2.4));
    const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    const pommelRingGeo = new THREE.TorusGeometry(L.rPommel, L.rPommelTube, 6, 14);
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.034 * S, 0)));

    const buildChaosBladeUnit = (parentNode, prefix, includeCorePivot) => {
        const unitGroup = makeGroup(`${prefix}_unit`);
        parentNode.add(unitGroup);

        const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matGuard, gem: matEmber }, {
            scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: `${prefix}_grip`
        });
        unitGroup.add(markNamedPart(gripRes.group));

        const guardY = gripRes.topY + 0.024 * S;
        const guardMesh = markNamedPart(makeMesh(`${prefix}_crossguard`, guardGeo, matGuard));
        guardMesh.position.set(0, guardY, 0);
        unitGroup.add(guardMesh);

        const ricasso = markNamedPart(makeMesh(`${prefix}_ricasso`, ricassoGeo, matCore));
        ricasso.position.set(0, guardY + 0.058 * S, 0);
        unitGroup.add(ricasso);

        for (const sz of [-1, 1]) {
            const cap = makeMesh(`${prefix}_guard_horn_${sz > 0 ? 'f' : 'b'}`, hornCapGeo, matCore);
            cap.position.set(0, guardY + 0.044 * S, sz * (hw - 0.010 * S));
            cap.rotation.x = sz * 0.28;
            unitGroup.add(cap);
            for (const sx of [-1, 1]) {
                const riv = makeMesh(`${prefix}_guard_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBlade);
                riv.position.set(sx * (L.guardThickX * 0.49), guardY + 0.006 * S, sz * (hw * 0.54));
                unitGroup.add(riv);
            }
        }

        mountSurfaceDecal(`${prefix}_sigil_l`, ricasso, crestMat, [0.062 * S, 0.062 * S], { face: '+x', surfaceOffset: 0.0045 * S, parent: unitGroup });
        mountSurfaceDecal(`${prefix}_sigil_r`, ricasso, crestMat, [0.062 * S, 0.062 * S], { face: '-x', surfaceOffset: 0.0045 * S, parent: unitGroup });

        if (includeCorePivot) {
            const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', unitGroup, [0, guardY + 0.006 * S, 0], {
                role: 'energy_core', order: 'XYZ', axes: ['y'],
                idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
            }));
            corePivot.add(makeMesh('chaos_core_ember', gemGeo, matEmber, false));
        } else {
            const twinGem = makeMesh(`${prefix}_guard_ember`, gemGeo, matEmber, false);
            twinGem.position.set(0, guardY + 0.006 * S, 0);
            twinGem.scale.setScalar(0.86);
            unitGroup.add(twinGem);
        }

        const bladeBaseY = guardY + 0.068 * S;
        const bladeMesh = markNamedPart(makeMesh(`${prefix}_blade_body`, bladeGeo, matBlade));
        bladeMesh.position.set(0, bladeBaseY, 0);
        unitGroup.add(bladeMesh);

        const spineMesh = makeMesh(`${prefix}_blade_spine`, spineGeo, matCore);
        spineMesh.position.set(0, bladeBaseY, 0);
        unitGroup.add(spineMesh);

        for (const sx of [-1, 1]) {
            const sideTag = sx > 0 ? 'l' : 'r';
            const fuller = makeMesh(`${prefix}_fuller_${sideTag}`, fullerBarGeo, matCore);
            fuller.position.set(sx * (L.bladeThickX * 0.50), bladeBaseY + bl * 0.42, 0.018 * S);
            fuller.rotation.x = 0.08;
            unitGroup.add(fuller);

            const veinMain = makeMesh(`${prefix}_magma_vein_${sideTag}`, veinMainGeo, matEmber, false);
            veinMain.position.set(sx * (L.bladeThickX * 0.50 + 0.005 * S), bladeBaseY + bl * 0.43, 0.020 * S);
            veinMain.rotation.x = 0.08;
            unitGroup.add(veinMain);

            const veinBranch = makeMesh(`${prefix}_magma_branch_${sideTag}`, veinBranchGeo, matEmber, false);
            veinBranch.position.set(sx * (L.bladeThickX * 0.50 + 0.004 * S), bladeBaseY + bl * 0.68, 0.064 * S);
            veinBranch.rotation.x = -0.34;
            unitGroup.add(veinBranch);
        }

        const pommelRingY = gripRes.pommelBottomY - 0.012 * S;
        const pommelRing = markNamedPart(makeMesh(`${prefix}_pommel_ring`, pommelRingGeo, matChain));
        pommelRing.position.set(0, pommelRingY, 0);
        unitGroup.add(pommelRing);

        return { unitGroup, guardY, bladeBaseY, pommelRingY };
    };

    const primaryUnit = buildChaosBladeUnit(animGroup, 'primary', true);

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, primaryUnit.pommelRingY - 0.012 * S, 0], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-42, 42], z: [-42, 42] }
    }));
    const tasselLen = twinPair ? 0.13 * S : 0.15 * S;
    const tassel = makeSkinnedTube('chaos_ember_wrap', [
        [0, 0, 0],
        [0.014 * S, -tasselLen * 0.48, -0.010 * S],
        [0.024 * S, -tasselLen, -0.016 * S]
    ], [0.015 * S, 0.022 * S, 0.009 * S], matWrap, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
    });
    for (const b of tassel.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }
    if (!twinPair) {
        const shackleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.028 * S, 0.024 * S, 0.006 * S, 2, 2.4));
        const shackleTip = makeMesh('pommel_shackle_tip', shackleGeo, matChain);
        shackleTip.position.set(tassel.tipLocalPos[0], tassel.tipLocalPos[1], tassel.tipLocalPos[2]);
        tassel.tipBone.add(shackleTip);
        shackleGeo.dispose();
    }

    if (twinPair) {
        const twinPivot = markNamedPart(mountPivotAtLocal('twin_blade_pivot', animGroup, [L.twinOffsetX, 0, L.twinOffsetZ], {
            role: 'weapon_secondary', order: 'YXZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-45, 45], y: [-60, 60], z: [-45, 45] }
        }));
        const twinRot = [0.05, 0.24, -0.14];
        const twinPos = [0, -0.02 * S, 0];
        const twinOffset = makeOffsetGroup(twinPivot, 'twin_blade_offset', { rot: twinRot, pos: twinPos });
        const twinUnit = buildChaosBladeUnit(twinOffset, 'twin', false);

        const pStartVec = new THREE.Vector3(0, primaryUnit.pommelRingY - 0.010 * S, 0);
        const twinEuler = new THREE.Euler(twinRot[0], twinRot[1], twinRot[2], 'XYZ');
        const pEndVec = new THREE.Vector3(0, twinUnit.pommelRingY - 0.010 * S, 0)
            .applyEuler(twinEuler)
            .add(new THREE.Vector3(L.twinOffsetX + twinPos[0], twinPos[1], L.twinOffsetZ + twinPos[2]));
        const pMidVec = new THREE.Vector3(
            (pStartVec.x + pEndVec.x) * 0.5,
            Math.min(pStartVec.y, pEndVec.y) - L.chainSag,
            (pStartVec.z + pEndVec.z) * 0.5 - 0.02 * S
        );

        const chainCurve = new THREE.QuadraticBezierCurve3(pStartVec, pMidVec, pEndVec);
        const chainArcLen = chainCurve.getLength();
        const linkCount = clampInt(Math.round(chainArcLen / (0.030 * S)), 9, 17, 13);
        const linkGeo = new THREE.TorusGeometry(L.rLink, L.rLinkTube, 6, 12);
        linkGeo.scale(0.66, 1.0, 0.86);

        const chainGroup = markNamedPart(makeGroup('forged_chaos_chain'));
        animGroup.add(chainGroup);
        const upAxis = new THREE.Vector3(0, 1, 0);

        for (let i = 0; i < linkCount; i++) {
            const t = i / (linkCount - 1);
            const pt = chainCurve.getPoint(t);
            const tan = chainCurve.getTangent(t).normalize();
            const linkMesh = makeMesh(`chain_link_${i + 1}`, linkGeo, matChain);
            linkMesh.position.copy(pt);
            linkMesh.quaternion.setFromUnitVectors(upAxis, tan);
            if (i % 2 === 1) linkMesh.rotateY(Math.PI * 0.5);
            chainGroup.add(linkMesh);
        }
        linkGeo.dispose();

        const midPt = chainCurve.getPoint(0.5);
        const midTan = chainCurve.getTangent(0.5).normalize();
        const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.044 * S, 0.036 * S, 0.008 * S, 2, 2.5));
        const midCollar = makeMesh('chain_ember_shackle', collarGeo, matGuard);
        midCollar.position.copy(midPt);
        midCollar.quaternion.setFromUnitVectors(upAxis, midTan);
        chainGroup.add(midCollar);
        collarGeo.dispose();

        addSocket('grip_offhand', twinOffset, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
        addAutoCollider(twinOffset, { name: 'col_blade_twin', type: 'capsule', axis: 'y', parentNode: twinOffset, layer: 'equipment' });
    } else {
        addSocket('grip_offhand', animGroup, [0, -0.08 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    }

    bladeGeo.dispose();
    spineGeo.dispose();
    guardGeo.dispose();
    ricassoGeo.dispose();
    hornCapGeo.dispose();
    fullerBarGeo.dispose();
    veinMainGeo.dispose();
    veinBranchGeo.dispose();
    rivetGeo.dispose();
    pommelRingGeo.dispose();
    gemGeo.dispose();

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, primaryUnit.bladeBaseY + bl, 0.082 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(primaryUnit.unitGroup, { name: 'col_blade_primary', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}