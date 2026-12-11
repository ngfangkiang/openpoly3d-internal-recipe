// Asset: blowgun | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon (ranged) | Rig: handheld_showcase | Pivot: grip-center (+Z muzzle)

export const meta = {
    id: 'blowgun',
    name: 'Jungle Ranger Blowgun',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'blowgun', 'ranged', 'ranger', 'tribal', 'jungle', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 0.96, min: 0.76, max: 1.16, step: 0.08 },
        hasDartQuiver: { type: 'boolean', group: 'structure', default: true },
        hasFeatherPlume: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Emerald Hunter Blowgun', values: { rarity: 'legendary', accentColor: '', barrelLength: 0.96, hasDartQuiver: true, hasFeatherPlume: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Scout Bamboo Pipe', values: { rarity: 'rare', accentColor: '', barrelLength: 0.76, hasDartQuiver: false, hasFeatherPlume: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand Canopy Longpipe', values: { rarity: 'legendary', accentColor: '', barrelLength: 1.16, hasDartQuiver: true, hasFeatherPlume: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Venom Glow Stalker', values: { rarity: 'epic', accentColor: '#00E5FF', barrelLength: 1.00, hasDartQuiver: true, hasFeatherPlume: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sunfire Quiver Pipe', values: { rarity: 'epic', accentColor: '#FF9E2C', barrelLength: 0.88, hasDartQuiver: true, hasFeatherPlume: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['poison_dart_bundle', 'jungle_dart_quiver', 'tribal_shaman_mask', 'golden_vinyl_ranger'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeGroup, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeLatheProfile, makeBeveledExtrude,
        makeRoundedBox, makeFaceted, makeTaperedTube, makeSkinnedTube,
        wrapRibbonOnSurface, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.76, 1.16, 0.96);
    const hasDartQuiver = options.hasDartQuiver !== undefined ? Boolean(options.hasDartQuiver) : true;
    const hasFeatherPlume = options.hasFeatherPlume !== undefined ? Boolean(options.hasFeatherPlume) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, barrelLength, hasDartQuiver, hasFeatherPlume, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { bamboo: '#9C6B3F', darkWood: '#5A3A22', leather: '#4D3220', brass: '#9AA4B2', bone: '#E6D8C0', feather: '#2F6FD6', glow: '#38BDF8' },
        epic: { bamboo: '#7D5A44', darkWood: '#3A2838', leather: '#3C2A3E', brass: '#B6895B', bone: '#E8DFD0', feather: '#9333EA', glow: '#A371F7' },
        legendary: { bamboo: '#A67242', darkWood: '#5E381E', leather: '#5A3A22', brass: '#D4A24C', bone: '#F2E5CC', feather: '#C93B4B', glow: '#34D399' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rearLen = 0.24 * S;
    const fwdLen = (barrelLength - 0.24) * S;

    const L = strictLayout({
        S,
        rearZ: -rearLen,
        muzzleZ: fwdLen,
        rBore: 0.015 * S,
        rBarrel: 0.026 * S,
        rGrip: 0.032 * S,
        rForeGrip: 0.030 * S,
        rMouthRim: 0.052 * S,
        rMuzzleRim: 0.058 * S,
        gripHalfLen: 0.082 * S,
        offhandZ: fwdLen * 0.44,
        plaqueZ: fwdLen * 0.22,
        coreZ: fwdLen * 0.62,
        quiverZ: fwdLen * 0.36,
        quiverX: -0.056 * S,
        rQuiver: 0.026 * S,
        quiverLen: 0.22 * S,
        hasDartQuiver,
        hasFeatherPlume
    });

    const matBamboo = makeMat('mat_bg_bamboo', 'wood_natural', { color: pal.bamboo, roughness: 0.72, metalness: 0.03, microKind: 'wood' });
    const matDarkWood = makeMat('mat_bg_darkwood', 'wood_natural', { color: pal.darkWood, roughness: 0.62, metalness: 0.04, microKind: 'wood' });
    const matLeather = makeMat('mat_bg_leather', 'secondary_trim', { color: pal.leather, roughness: 0.78, metalness: 0.02, microKind: 'leather' });
    const matBrass = makeMat('mat_bg_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.55, hdrMetalness: 0.88 });
    const matBone = makeMat('mat_bg_bone', 'organic_skin', { color: pal.bone, roughness: 0.46, metalness: 0.03, microKind: 'horn_bone' });
    const matFeather = makeMat('mat_bg_feather', 'cloth_accent', { color: pal.feather, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matBore = makeMat('mat_bg_bore', 'metal_hardware', { color: '#1B1E24', roughness: 0.86, metalness: 0.08 });
    const matGem = makeMat('mat_bg_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bg_bamboo) matByName.mat_bg_bamboo.color.set(p.bamboo);
        if (matByName.mat_bg_darkwood) matByName.mat_bg_darkwood.color.set(p.darkWood);
        if (matByName.mat_bg_leather) matByName.mat_bg_leather.color.set(p.leather);
        if (matByName.mat_bg_brass) matByName.mat_bg_brass.color.set(p.brass);
        if (matByName.mat_bg_bone) matByName.mat_bg_bone.color.set(p.bone);
        if (matByName.mat_bg_feather) matByName.mat_bg_feather.color.set(p.feather);
        if (matByName.mat_bg_gem) {
            matByName.mat_bg_gem.color.set(g);
            setDayEmissive(matByName.mat_bg_gem, g, 0.35);
            setNightEmissive(matByName.mat_bg_gem, g, 1.45);
        }
    });

    const n1Z = L.muzzleZ * 0.14;
    const n2Z = L.muzzleZ * 0.54;
    const n3Z = L.muzzleZ * 0.82;

    const barrelPts = [
        [0, L.rearZ + 0.032 * S],
        [L.rBore, L.rearZ + 0.032 * S],
        [L.rMouthRim * 0.74, L.rearZ + 0.006 * S],
        [L.rMouthRim, L.rearZ],
        [L.rMouthRim * 1.02, L.rearZ + 0.018 * S],
        [L.rBarrel * 1.24, L.rearZ + 0.068 * S],
        [L.rBarrel * 1.06, -L.gripHalfLen - 0.02 * S],
        [L.rBarrel * 1.12, 0],
        [L.rBarrel * 1.04, L.gripHalfLen + 0.02 * S],
        [L.rBarrel * 1.16, n1Z],
        [L.rBarrel * 1.02, n1Z + 0.022 * S],
        [L.rBarrel * 0.98, L.offhandZ],
        [L.rBarrel * 1.14, n2Z],
        [L.rBarrel * 0.96, n2Z + 0.022 * S],
        [L.rBarrel * 1.12, n3Z],
        [L.rBarrel * 0.98, n3Z + 0.022 * S],
        [L.rBarrel * 1.30, L.muzzleZ - 0.072 * S],
        [L.rMuzzleRim * 0.94, L.muzzleZ - 0.014 * S],
        [L.rMuzzleRim * 0.86, L.muzzleZ],
        [L.rBore, L.muzzleZ - 0.005 * S],
        [L.rBore, L.muzzleZ - 0.048 * S],
        [0, L.muzzleZ - 0.048 * S]
    ];
    const barrelGeo = bakeConvexEdgeHighlight(makeLatheProfile(barrelPts, 20), 0.10);
    const barrelMesh = markNamedPart(makeMesh('blowgun_barrel_body', barrelGeo, matBamboo));
    barrelMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(barrelMesh);
    barrelGeo.dispose();

    const mouthCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.rearZ + 0.010 * S],
        [L.rMouthRim * 0.98, L.rearZ + 0.010 * S],
        [L.rMouthRim * 1.08, L.rearZ + 0.020 * S],
        [L.rMouthRim * 0.92, L.rearZ + 0.042 * S],
        [L.rBarrel * 1.38, L.rearZ + 0.064 * S],
        [L.rBarrel * 1.18, L.rearZ + 0.076 * S],
        [0, L.rearZ + 0.076 * S]
    ], 18), 0.14);
    const mouthCollar = markNamedPart(makeMesh('blowgun_mouthpiece_collar', mouthCollarGeo, matDarkWood));
    mouthCollar.rotation.x = Math.PI * 0.5;
    animGroup.add(mouthCollar);
    mouthCollarGeo.dispose();

    const lipRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.rearZ - 0.004 * S],
        [L.rMouthRim * 0.90, L.rearZ - 0.004 * S],
        [L.rMouthRim * 1.05, L.rearZ + 0.006 * S],
        [L.rMouthRim * 0.94, L.rearZ + 0.016 * S],
        [0, L.rearZ + 0.016 * S]
    ], 18), 0.12);
    const lipRing = markNamedPart(makeMesh('blowgun_mouthpiece_cushion', lipRingGeo, matBone));
    lipRing.rotation.x = Math.PI * 0.5;
    animGroup.add(lipRing);
    lipRingGeo.dispose();

    const gripSleeveGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -L.gripHalfLen],
        [L.rGrip * 0.94, -L.gripHalfLen],
        [L.rGrip * 1.06, -L.gripHalfLen * 0.45],
        [L.rGrip * 1.02, 0],
        [L.rGrip * 1.06, L.gripHalfLen * 0.45],
        [L.rGrip * 0.94, L.gripHalfLen],
        [0, L.gripHalfLen]
    ], 16), 0.10);
    const gripSleeve = markNamedPart(makeMesh('blowgun_grip_sleeve', gripSleeveGeo, matDarkWood));
    gripSleeve.rotation.x = Math.PI * 0.5;
    animGroup.add(gripSleeve);
    gripSleeveGeo.dispose();

    const gripWrapGeo = wrapRibbonOnSurface((y) => L.rGrip * 1.04 + Math.cos(y * 16) * 0.0012 * S, -L.gripHalfLen * 0.88, L.gripHalfLen * 0.88, {
        turns: 5.5, samples: 44, thickness: 0.005 * S, width: 0.018 * S, embed: 0.0015 * S, profile: 'strap'
    });
    const gripWrap = markNamedPart(makeMesh('blowgun_grip_wrap', gripWrapGeo, matLeather));
    gripWrap.rotation.x = Math.PI * 0.5;
    animGroup.add(gripWrap);
    gripWrapGeo.dispose();

    for (const [tag, zPos] of [['rear', -L.gripHalfLen - 0.008 * S], ['front', L.gripHalfLen + 0.008 * S]]) {
        const bGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, zPos - 0.016 * S],
            [L.rGrip * 1.18, zPos - 0.016 * S],
            [L.rGrip * 1.28, zPos],
            [L.rGrip * 1.18, zPos + 0.016 * S],
            [0, zPos + 0.016 * S]
        ], 16), 0.15);
        const bolster = markNamedPart(makeMesh(`blowgun_grip_bolster_${tag}`, bGeo, matBrass));
        bolster.rotation.x = Math.PI * 0.5;
        animGroup.add(bolster);
        bGeo.dispose();
    }

    const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.048 * S, -0.010 * S],
        [0.056 * S, -0.010 * S],
        [0.036 * S, -0.068 * S],
        [-0.010 * S, -0.074 * S],
        [-0.042 * S, -0.046 * S]
    ], 0.028 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.14);
    const handstopFin = markNamedPart(makeMesh('blowgun_handstop_fin', finGeo, matDarkWood));
    handstopFin.position.set(0, -L.rGrip * 0.72, 0.022 * S);
    animGroup.add(handstopFin);
    finGeo.dispose();

    for (const [idx, nz] of [n1Z, n2Z, n3Z].entries()) {
        const ringGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, nz - 0.014 * S],
            [L.rBarrel * 1.26, nz - 0.014 * S],
            [L.rBarrel * 1.36, nz],
            [L.rBarrel * 1.26, nz + 0.014 * S],
            [0, nz + 0.014 * S]
        ], 16), 0.14);
        const ringMesh = markNamedPart(makeMesh(`blowgun_node_ring_${idx + 1}`, ringGeo, matBrass));
        ringMesh.rotation.x = Math.PI * 0.5;
        animGroup.add(ringMesh);
        ringGeo.dispose();
    }

    const fgHalf = 0.068 * S;
    const fgSleeveGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.offhandZ - fgHalf],
        [L.rForeGrip * 0.94, L.offhandZ - fgHalf],
        [L.rForeGrip * 1.08, L.offhandZ],
        [L.rForeGrip * 0.94, L.offhandZ + fgHalf],
        [0, L.offhandZ + fgHalf]
    ], 16), 0.10);
    const fgSleeve = markNamedPart(makeMesh('blowgun_foregrip_sleeve', fgSleeveGeo, matBone));
    fgSleeve.rotation.x = Math.PI * 0.5;
    animGroup.add(fgSleeve);
    fgSleeveGeo.dispose();

    const fgWrapGeo = wrapRibbonOnSurface(L.rForeGrip * 1.06, L.offhandZ - fgHalf * 0.85, L.offhandZ + fgHalf * 0.85, {
        turns: 4.5, samples: 36, thickness: 0.0045 * S, width: 0.016 * S, embed: 0.0012 * S, profile: 'strap'
    });
    const fgWrap = markNamedPart(makeMesh('blowgun_foregrip_wrap', fgWrapGeo, matLeather));
    fgWrap.rotation.x = Math.PI * 0.5;
    animGroup.add(fgWrap);
    fgWrapGeo.dispose();

    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.036 * S, 0.115 * S, 0.008 * S, 2, 2.4), 0.14);
    const plaqueMesh = markNamedPart(makeMesh('blowgun_totem_plaque', plaqueGeo, matDarkWood));
    plaqueMesh.position.set(0, L.rBarrel * 0.94, L.plaqueZ);
    animGroup.add(plaqueMesh);
    plaqueGeo.dispose();

    const tribalMat = makeCanvasDecal('mat_bg_tribal_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.darkWood;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.strokeStyle = pal.bone;
        ctx2d.lineWidth = 8;
        for (const cy of [h * 0.28, h * 0.50, h * 0.72]) {
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.16, cy + 16);
            ctx2d.lineTo(w * 0.50, cy - 22);
            ctx2d.lineTo(w * 0.84, cy + 16);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.50, h * 0.50, w * 0.11, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.36, metalness: 0.24 });
    mountSurfaceDecal('blowgun_totem_decal', plaqueMesh, tribalMat, [0.052 * S, 0.088 * S], {
        face: '+y', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.030 * S, 0.058 * S, 0.008 * S, 2, 2.4), 0.14);
    const cradleMesh = markNamedPart(makeMesh('blowgun_core_cradle', cradleGeo, matBrass));
    cradleMesh.position.set(0, L.rBarrel * 0.96, L.coreZ);
    animGroup.add(cradleMesh);
    cradleGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.rBarrel * 1.46, L.coreZ], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)), 0.16);
    corePivot.add(makeMesh('blowgun_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    const muzzleCrownGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.muzzleZ - 0.074 * S],
        [L.rBarrel * 1.38, L.muzzleZ - 0.074 * S],
        [L.rMuzzleRim * 0.88, L.muzzleZ - 0.048 * S],
        [L.rMuzzleRim * 1.04, L.muzzleZ - 0.018 * S],
        [L.rMuzzleRim * 0.96, L.muzzleZ - 0.002 * S],
        [L.rBore * 1.35, L.muzzleZ - 0.002 * S],
        [L.rBore * 1.35, L.muzzleZ - 0.016 * S],
        [0, L.muzzleZ - 0.016 * S]
    ], 20), 0.15);
    const muzzleCrown = markNamedPart(makeMesh('blowgun_muzzle_crown', muzzleCrownGeo, matBrass));
    muzzleCrown.rotation.x = Math.PI * 0.5;
    animGroup.add(muzzleCrown);
    muzzleCrownGeo.dispose();

    const borePlugGeo = makeLatheProfile([
        [0, L.muzzleZ - 0.044 * S],
        [L.rBore * 0.96, L.muzzleZ - 0.044 * S],
        [L.rBore * 0.96, L.muzzleZ - 0.036 * S],
        [0, L.muzzleZ - 0.036 * S]
    ], 12);
    const borePlug = markNamedPart(makeMesh('blowgun_muzzle_bore_plug', borePlugGeo, matBore, false));
    borePlug.rotation.x = Math.PI * 0.5;
    animGroup.add(borePlug);
    borePlugGeo.dispose();

    const sightGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.026 * S, 0],
        [0.022 * S, 0],
        [0.016 * S, 0.048 * S],
        [-0.010 * S, 0.056 * S],
        [-0.024 * S, 0.030 * S]
    ], 0.018 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.14);
    const sightPost = markNamedPart(makeMesh('blowgun_sight_post', sightGeo, matBrass));
    sightPost.position.set(0, L.rBarrel * 0.96, L.muzzleZ - 0.068 * S);
    animGroup.add(sightPost);
    sightGeo.dispose();

    const beadGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    const sightBead = markNamedPart(makeMesh('blowgun_sight_bead', beadGeo, matGem, false));
    sightBead.position.set(0, L.rBarrel * 0.96 + 0.048 * S, L.muzzleZ - 0.066 * S);
    animGroup.add(sightBead);
    beadGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
    const rivetCoords = [
        [0.032 * S, L.rBarrel * 1.02, L.plaqueZ - 0.036 * S],
        [-0.032 * S, L.rBarrel * 1.02, L.plaqueZ - 0.036 * S],
        [0.032 * S, L.rBarrel * 1.02, L.plaqueZ + 0.036 * S],
        [-0.032 * S, L.rBarrel * 1.02, L.plaqueZ + 0.036 * S]
    ];
    for (const [i, rc] of rivetCoords.entries()) {
        const riv = markNamedPart(makeMesh(`blowgun_rivet_${i + 1}`, rivetGeo, matBrass));
        riv.position.set(rc[0], rc[1], rc[2]);
        animGroup.add(riv);
    }
    rivetGeo.dispose();

    if (hasDartQuiver) {
        const quiverGroup = markNamedPart(makeGroup('blowgun_dart_quiver'));
        quiverGroup.position.set(L.quiverX, -0.008 * S, L.quiverZ);
        animGroup.add(quiverGroup);

        const qHalf = L.quiverLen * 0.5;
        const qBodyGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -qHalf],
            [L.rQuiver * 0.92, -qHalf],
            [L.rQuiver * 1.06, -qHalf * 0.2],
            [L.rQuiver * 1.12, qHalf * 0.7],
            [L.rQuiver * 1.18, qHalf],
            [L.rQuiver * 0.82, qHalf],
            [L.rQuiver * 0.82, qHalf - 0.024 * S],
            [0, qHalf - 0.024 * S]
        ], 16), 0.12);
        const qBody = makeMesh('quiver_tube_body', qBodyGeo, matLeather);
        qBody.rotation.x = Math.PI * 0.5;
        quiverGroup.add(qBody);
        qBodyGeo.dispose();

        const qCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -qHalf - 0.014 * S],
            [L.rQuiver * 0.98, -qHalf - 0.006 * S],
            [L.rQuiver * 1.04, -qHalf + 0.018 * S],
            [0, -qHalf + 0.018 * S]
        ], 14), 0.14);
        const qCap = makeMesh('quiver_end_cap', qCapGeo, matBrass);
        qCap.rotation.x = Math.PI * 0.5;
        quiverGroup.add(qCap);
        qCapGeo.dispose();

        for (const [bIdx, bz] of [-qHalf * 0.52, qHalf * 0.52].entries()) {
            const brkGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.024 * S, 0.026 * S, 0.006 * S, 2, 2.3), 0.14);
            const brk = makeMesh(`quiver_clamp_${bIdx + 1}`, brkGeo, matBrass);
            brk.position.set(0.028 * S, 0.004 * S, bz);
            quiverGroup.add(brk);
            brkGeo.dispose();

            const strapGeo = makeTaperedTube([
                [0.056 * S, 0.026 * S, bz],
                [0.014 * S, 0.032 * S, bz],
                [-L.rQuiver * 1.08, 0.004 * S, bz],
                [0.014 * S, -0.028 * S, bz],
                [0.056 * S, -0.024 * S, bz]
            ], 0.007 * S, 16, 8, { profile: 'strap', aspect: 0.45 });
            quiverGroup.add(makeMesh(`quiver_strap_${bIdx + 1}`, strapGeo, matDarkWood));
            strapGeo.dispose();
        }

        const dartOffsets = [
            [-0.008 * S, 0.008 * S, 0.012 * S],
            [0.009 * S, 0.006 * S, 0.0],
            [0.0, -0.009 * S, -0.010 * S]
        ];
        for (const [dIdx, dOff] of dartOffsets.entries()) {
            const shaftGeo = makeLatheProfile([
                [0, qHalf - 0.030 * S],
                [0.0042 * S, qHalf - 0.030 * S],
                [0.0038 * S, qHalf + 0.065 * S],
                [0, qHalf + 0.072 * S]
            ], 8);
            const shaft = makeMesh(`quiver_dart_shaft_${dIdx + 1}`, shaftGeo, matBone);
            shaft.rotation.x = Math.PI * 0.5;
            shaft.position.set(dOff[0], dOff[1], dOff[2]);
            quiverGroup.add(shaft);
            shaftGeo.dispose();

            const tuftGeo = bakeConvexEdgeHighlight(makeLatheProfile([
                [0, qHalf + 0.042 * S],
                [0.005 * S, qHalf + 0.042 * S],
                [0.0115 * S, qHalf + 0.074 * S],
                [0.009 * S, qHalf + 0.088 * S],
                [0, qHalf + 0.084 * S]
            ], 10), 0.12);
            const tuft = makeMesh(`quiver_dart_fletch_${dIdx + 1}`, tuftGeo, dIdx === 1 && roleProfile.enableEnergyCore ? matGem : matFeather);
            tuft.rotation.x = Math.PI * 0.5;
            tuft.position.set(dOff[0], dOff[1], dOff[2]);
            quiverGroup.add(tuft);
            tuftGeo.dispose();
        }
    }

    if (hasFeatherPlume) {
        const ringZ = L.muzzleZ - 0.060 * S;
        const ringGeo = new THREE.TorusGeometry(0.018 * S, 0.0055 * S, 6, 12);
        const plumeRing = markNamedPart(makeMesh('blowgun_plume_ring', ringGeo, matBrass));
        plumeRing.position.set(0, -L.rBarrel * 1.42, ringZ);
        plumeRing.rotation.y = Math.PI * 0.5;
        animGroup.add(plumeRing);
        ringGeo.dispose();

        const claspGeo = makeLatheProfile([
            [0, -0.016 * S],
            [0.013 * S, -0.012 * S],
            [0.015 * S, 0.008 * S],
            [0, 0.012 * S]
        ], 10);
        const clasp = markNamedPart(makeMesh('blowgun_plume_clasp', claspGeo, matBone));
        clasp.position.set(0, -L.rBarrel * 1.85, ringZ);
        animGroup.add(clasp);
        claspGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, -L.rBarrel * 1.92, ringZ], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const plume = makeSkinnedTube('blowgun_feather_plume', [
            [0, 0, 0],
            [0.006 * S, -0.068 * S, -0.016 * S],
            [0.012 * S, -0.142 * S, -0.032 * S]
        ], [0.014 * S, 0.026 * S, 0.007 * S], matFeather, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of plume.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('grip_offhand', animGroup, [0, 0, L.offhandZ], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [0, 0, L.muzzleZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_blowgun_main', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}