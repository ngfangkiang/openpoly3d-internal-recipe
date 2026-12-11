// Asset: curved_serrated_beast_cleaver | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Role: orc_monster melee_blade | Curved serrated cleaver with spine clamps, bone tusks, molten core & skinned war-tassel
// Rig: handheld_showcase (grip-center locked at [0,0,0], tip +Y, cutting edge +Z, spine -Z)

export const meta = {
    id: 'curved_serrated_beast_cleaver',
    name: 'Curved Serrated Beast Cleaver',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.68, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'cleaver', 'blade', 'orc', 'beast', 'serrated', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.84, min: 0.64, max: 1.04, step: 0.08 },
        bladeWidth: { type: 'number', group: 'proportion', default: 0.26, min: 0.20, max: 0.34, step: 0.02 },
        hasBoneTotem: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ironjaw Beast Cleaver', values: { rarity: 'epic', accentColor: '', bladeLength: 0.84, bladeWidth: 0.26, hasBoneTotem: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Raider Chopper', values: { rarity: 'rare', accentColor: '', bladeLength: 0.64, bladeWidth: 0.20, hasBoneTotem: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Warlord Greatcleaver', values: { rarity: 'legendary', accentColor: '', bladeLength: 1.04, bladeWidth: 0.34, hasBoneTotem: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Magma Fang Cleaver', values: { rarity: 'legendary', accentColor: '#FF5A1F', bladeLength: 0.88, bladeWidth: 0.28, hasBoneTotem: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Broad Butcher Blade', values: { rarity: 'epic', accentColor: '#00E5FF', bladeLength: 0.76, bladeWidth: 0.32, hasBoneTotem: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['orc_warlord_berserker', 'spiked_bone_buckler', 'tusked_trophy_pauldron', 'molten_forge_anvil'],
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

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.64, 1.04, 0.84);
    const bladeWidth = clamp(options.bladeWidth, 0.20, 0.34, 0.26);
    const hasBoneTotem = options.hasBoneTotem !== undefined ? Boolean(options.hasBoneTotem) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bladeLength, bladeWidth, hasBoneTotem, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity, hostRoleTrack: 'orc_monster'
    });

    const PALETTES = {
        rare: { blade: '#9BA6B2', iron: '#3A414A', brass: '#A98752', bone: '#DDD2BC', grip: '#4D3322', cloth: '#7A3232', glow: '#FF8A2B' },
        epic: { blade: '#B4C0CC', iron: '#323740', brass: '#C89240', bone: '#E6DAC2', grip: '#5A3A22', cloth: '#B8333E', glow: '#FF6B1A' },
        legendary: { blade: '#CAD4DE', iron: '#282C34', brass: '#D8A448', bone: '#EFE5CE', grip: '#4A2C1D', cloth: '#C93B4B', glow: '#FF4E1A' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.28 * S,
        rGrip: 0.027 * S,
        guardW: Math.max(0.28, bladeWidth * 1.18) * S,
        guardH: 0.105 * S,
        guardThickX: 0.076 * S,
        bladeLen: bladeLength * S,
        bladeW: bladeWidth * S,
        bladeThickX: 0.044 * S,
        spineThickX: 0.064 * S,
        clampThickX: 0.080 * S,
        ricassoThickX: 0.060 * S,
        fissureThickX: 0.072 * S,
        rRivet: 0.012 * S,
        hasBoneTotem
    });

    const matBlade = makeMat('mat_cleaver_blade', 'metal_hardware', {
        color: pal.blade, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92, weathering: 'subtle'
    });
    const matIron = makeMat('mat_cleaver_iron', 'primary_surface', {
        color: pal.iron, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.84, weathering: 'subtle'
    });
    const matBrass = makeMat('mat_cleaver_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matBone = makeMat('mat_cleaver_bone', 'organic_skin', {
        color: pal.bone, roughness: 0.58, metalness: 0.04, microKind: 'horn_bone'
    });
    const matGrip = makeMat('mat_cleaver_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matCloth = makeMat('mat_cleaver_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matEmber = makeMat('mat_cleaver_ember', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cleaver_blade) matByName.mat_cleaver_blade.color.set(p.blade);
        if (matByName.mat_cleaver_iron) matByName.mat_cleaver_iron.color.set(p.iron);
        if (matByName.mat_cleaver_brass) matByName.mat_cleaver_brass.color.set(p.brass);
        if (matByName.mat_cleaver_bone) matByName.mat_cleaver_bone.color.set(p.bone);
        if (matByName.mat_cleaver_cloth) matByName.mat_cleaver_cloth.color.set(p.cloth);
        if (matByName.mat_cleaver_ember) {
            matByName.mat_cleaver_ember.color.set(g);
            setDayEmissive(matByName.mat_cleaver_ember, g, 0.32);
            setNightEmissive(matByName.mat_cleaver_ember, g, 1.55);
        }
    });

    // 1. Ergonomic wrapped leather grip & heavy counterweight pommel (centered at [0,0,0])
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matIron, gem: matEmber }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    // Heavy iron pommel counterweight collar + brass studs
    const pommelWeightGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.056 * S, 0.088 * S, 0.016 * S, 2, 2.4));
    const pommelWeight = markNamedPart(makeMesh('cleaver_pommel_weight', pommelWeightGeo, matIron));
    pommelWeight.position.set(0, gripRes.pommelBottomY + 0.018 * S, -0.008 * S);
    animGroup.add(pommelWeight);
    pommelWeightGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sx of [-1, 1]) {
        const pRiv = makeMesh(`pommel_stud_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
        pRiv.position.set(sx * 0.036 * S, gripRes.pommelBottomY + 0.018 * S, -0.008 * S);
        animGroup.add(pRiv);
    }

    // 2. Oversized asymmetric forged iron guard & collar
    const guardY = gripRes.topY + 0.024 * S;
    const gFwd = L.guardW * 0.56;
    const gBack = L.guardW * 0.48;
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-gBack, 0.024 * S],
        [-gBack * 0.65, -0.038 * S],
        [0, -0.048 * S],
        [gFwd * 0.58, -0.032 * S],
        [gFwd, 0.018 * S],
        [gFwd * 0.86, 0.062 * S],
        [gFwd * 0.34, 0.042 * S],
        [0, 0.056 * S],
        [-gBack * 0.38, 0.046 * S],
        [-gBack * 0.88, 0.068 * S]
    ], L.guardThickX, 0.012 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.14);
    const guardMesh = markNamedPart(makeMesh('cleaver_guard_body', guardGeo, matIron));
    guardMesh.position.set(0, guardY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.88, 0.064 * S, L.bladeW * 0.82, 0.014 * S, 2, 2.4));
    const collarMesh = markNamedPart(makeMesh('cleaver_guard_collar', collarGeo, matBrass));
    collarMesh.position.set(0, guardY + 0.052 * S, L.bladeW * 0.06);
    animGroup.add(collarMesh);
    collarGeo.dispose();

    // 3. Curved serrated beast cleaver blade (2D u -> +Z cutting edge, v -> +Y length)
    const bladeBaseY = guardY + 0.064 * S;
    const len = L.bladeLen;
    const bw = L.bladeW;
    const bellyU = (t) => bw * (0.38 + 0.44 * Math.sin(t * Math.PI * 0.84) + 0.18 * t);
    const bladePts = [
        [-bw * 0.22, 0],
        [bw * 0.36, 0],
        [bw * 0.42, len * 0.09]
    ];
    const toothCount = 4;
    for (let i = 0; i < toothCount; i++) {
        const t0 = 0.16 + i * 0.175;
        const t1 = t0 + 0.085;
        const notchDepth = bw * (0.14 + 0.02 * (i % 2));
        const toothOut = bw * 0.07;
        bladePts.push([bellyU(t0) - notchDepth, len * t0]);
        bladePts.push([bellyU(t1) + toothOut, len * t1]);
    }
    bladePts.push(
        [bw * 0.86, len * 0.89],
        [bw * 0.44, len * 1.00],
        [-bw * 0.06, len * 0.94],
        [-bw * 0.14, len * 0.72],
        [-bw * 0.06, len * 0.44],
        [-bw * 0.18, len * 0.18]
    );
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, L.bladeThickX, 0.010 * S, {
        axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
    }), 0.16);
    const bladeMesh = markNamedPart(makeMesh('cleaver_blade_main', bladeGeo, matBlade));
    bladeMesh.position.set(0, bladeBaseY, 0);
    animGroup.add(bladeMesh);
    bladeGeo.dispose();

    // 4. Heavy dark-iron reinforced spine rib (proud by +0.010*S per side -> zero Z-fighting)
    const spineGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-bw * 0.26, -0.01 * S],
        [bw * 0.02, -0.01 * S],
        [bw * 0.04, len * 0.18],
        [bw * 0.16, len * 0.44],
        [bw * 0.08, len * 0.72],
        [bw * 0.12, len * 0.90],
        [-bw * 0.10, len * 0.92],
        [-bw * 0.18, len * 0.72],
        [-bw * 0.10, len * 0.44],
        [-bw * 0.22, len * 0.18]
    ], L.spineThickX, 0.010 * S, { axis: 'x', cornerRadius: 0.009 * S, bevelSegments: 2 }), 0.14);
    const spineMesh = markNamedPart(makeMesh('cleaver_spine_rib', spineGeo, matIron));
    spineMesh.position.set(0, bladeBaseY, 0);
    animGroup.add(spineMesh);
    spineGeo.dispose();

    // 3 Forged spine-clamp straps + 6 domed brass rivets
    const clampFrac = [0.22, 0.50, 0.76];
    const clampSpineZ = [-bw * 0.10, -bw * 0.01, -bw * 0.07];
    for (const [idx, frac] of clampFrac.entries()) {
        const cGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.clampThickX, 0.056 * S, bw * 0.34, 0.012 * S, 2, 2.4));
        const clampMesh = markNamedPart(makeMesh(`cleaver_spine_clamp_${idx + 1}`, cGeo, matIron));
        clampMesh.position.set(0, bladeBaseY + len * frac, clampSpineZ[idx]);
        clampMesh.rotation.x = idx === 1 ? -0.10 : 0.08;
        animGroup.add(clampMesh);
        cGeo.dispose();

        for (const sx of [-1, 1]) {
            const riv = makeMesh(`spine_clamp_rivet_${idx + 1}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
            riv.position.set(sx * (L.clampThickX * 0.50), bladeBaseY + len * frac, clampSpineZ[idx] + bw * 0.05);
            animGroup.add(riv);
        }
    }

    // 5. Recessed ricasso cheek armor plate + molten fissure inlay + tribal claw decals
    const ricassoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.ricassoThickX, 0.14 * S, bw * 0.52, 0.012 * S, 2, 2.4));
    const ricassoMesh = markNamedPart(makeMesh('cleaver_ricasso_plate', ricassoGeo, matIron));
    ricassoMesh.position.set(0, bladeBaseY + 0.095 * S, bw * 0.10);
    animGroup.add(ricassoMesh);
    ricassoGeo.dispose();

    const brandMat = makeCanvasDecal('mat_cleaver_brand', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.iron;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 16;
        ctx2d.lineCap = 'round';
        for (const ox of [-46, 0, 46]) {
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5 + ox - 18, h * 0.22);
            ctx2d.quadraticCurveTo(w * 0.5 + ox + 10, h * 0.50, w * 0.5 + ox - 8, h * 0.80);
            ctx2d.stroke();
        }
    }, { width: 256, height: 256, roughness: 0.34, metalness: 0.25 });
    mountSurfaceDecal('cleaver_brand_l', ricassoMesh, brandMat, [0.088 * S, 0.088 * S], { face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('cleaver_brand_r', ricassoMesh, brandMat, [0.088 * S, 0.088 * S], { face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup });

    if (roleProfile.enableEnergyCore) {
        const fissureGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [bw * 0.14, len * 0.28],
            [bw * 0.28, len * 0.44],
            [bw * 0.34, len * 0.64],
            [bw * 0.24, len * 0.78],
            [bw * 0.18, len * 0.62],
            [bw * 0.16, len * 0.44]
        ], L.fissureThickX, 0.006 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.12);
        const fissureMesh = markNamedPart(makeMesh('cleaver_magma_fissure', fissureGeo, matEmber, false));
        fissureMesh.position.set(0, bladeBaseY, 0);
        animGroup.add(fissureMesh);
        fissureGeo.dispose();
    }

    // 6. Standard Energy Core Pivot (core_pivot) seated inside forged guard housing
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, guardY + 0.006 * S, bw * 0.02], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
    corePivot.add(makeMesh('cleaver_ember_core', gemGeo, matEmber, false));
    gemGeo.dispose();

    const cageGeo = new THREE.TorusGeometry(0.044 * S, 0.009 * S, 8, 16);
    for (const sx of [-1, 1]) {
        const cage = makeMesh(`core_cage_ring_${sx > 0 ? 'l' : 'r'}`, cageGeo, matBrass);
        cage.position.set(sx * (L.guardThickX * 0.48), guardY + 0.006 * S, bw * 0.02);
        cage.rotation.y = Math.PI * 0.5;
        animGroup.add(cage);
    }
    cageGeo.dispose();

    // 7. Structure Knob: Bone Totem Tusks, Spine Hook & Skinned War-Tassel
    if (L.hasBoneTotem) {
        // Asymmetric rear trophy tusk curving up from -Z guard
        const rearTuskGeo = makeTaperedTube([
            [0, guardY + 0.02 * S, -gBack * 0.72],
            [0.012 * S, guardY + 0.08 * S, -gBack * 1.18],
            [0.016 * S, guardY + 0.18 * S, -gBack * 1.24],
            [0.008 * S, guardY + 0.26 * S, -gBack * 0.96]
        ], [0.028 * S, 0.022 * S, 0.014 * S, 0.005 * S], 14, 10, { profile: 'round' });
        animGroup.add(markNamedPart(makeMesh('cleaver_guard_tusk_rear', rearTuskGeo, matBone)));
        rearTuskGeo.dispose();

        // Forward lower fang spike guarding fingers
        const frontFangGeo = makeTaperedTube([
            [0, guardY + 0.01 * S, gFwd * 0.76],
            [-0.008 * S, guardY - 0.04 * S, gFwd * 1.12],
            [-0.010 * S, guardY - 0.11 * S, gFwd * 1.02]
        ], [0.022 * S, 0.014 * S, 0.004 * S], 10, 8, { profile: 'round' });
        animGroup.add(markNamedPart(makeMesh('cleaver_guard_fang_front', frontFangGeo, matBone)));
        frontFangGeo.dispose();

        // Twin bone horn studs on upper spine clamp
        for (const sx of [-1, 1]) {
            const studGeo = makeTaperedTube([
                [sx * (L.clampThickX * 0.40), bladeBaseY + len * 0.76, -bw * 0.12],
                [sx * (L.clampThickX * 0.85), bladeBaseY + len * 0.81, -bw * 0.24]
            ], [0.016 * S, 0.004 * S], 8, 8, { profile: 'round' });
            animGroup.add(makeMesh(`cleaver_spine_horn_${sx > 0 ? 'l' : 'r'}`, studGeo, matBone));
            studGeo.dispose();
        }

        // Pommel ring + skinned war-banner tassel (<= 0.15 m)
        const rRing = 0.024 * S;
        const ringGeo = new THREE.TorusGeometry(rRing, 0.007 * S, 6, 12);
        const pommelRing = makeMesh('cleaver_pommel_ring', ringGeo, matBrass);
        pommelRing.position.set(0, gripRes.pommelBottomY - 0.014 * S, -0.008 * S);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.020 * S, -0.008 * S], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('cleaver_war_tassel', [
            [0, 0, 0],
            [0.010 * S, -0.068 * S, -0.014 * S],
            [0.018 * S, -0.140 * S, -0.022 * S]
        ], [0.018 * S, 0.026 * S, 0.009 * S], matCloth, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
        const beadGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);
        const bead = makeMesh('cleaver_tassel_bone_bead', beadGeo, matBone);
        bead.position.set(0, -0.018 * S, 0);
        tassel.bones[0].add(bead);
        beadGeo.dispose();
    }

    rivetGeo.dispose();

    // 8. Standard Hardware Sockets & Analytical Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.095 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, bladeBaseY + len * 1.00, bw * 0.44], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_cleaver_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}