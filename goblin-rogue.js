// Asset: goblin_rogue | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl Chibi Goblin Rogue · Hybrid Soft-Rigged Biped · Hero Asymmetry & Poison Alchemy Gear
// Knobs: colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale

export const meta = {
    id: 'goblin_rogue',
    name: 'Goblin Rogue',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'goblin', 'rogue', 'assassin', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'moss_cutthroat', options: ['moss_cutthroat', 'shadow_burglar', 'cave_raider'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 0.98, min: 0.86, max: 1.14, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 1, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'assassin_hood', options: ['assassin_hood', 'goggles_bare', 'bandana_mohawk'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.82, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Moss Cutthroat', values: { colorway: 'moss_cutthroat', accentColor: '', buildWidth: 0.98, pauldronsTier: 1, headgearStyle: 'assassin_hood', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Lean Slink', values: { colorway: 'moss_cutthroat', accentColor: '', buildWidth: 0.86, pauldronsTier: 1, headgearStyle: 'goggles_bare', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Armored Raider', values: { colorway: 'cave_raider', accentColor: '', buildWidth: 1.14, pauldronsTier: 3, headgearStyle: 'assassin_hood', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Burglar', values: { colorway: 'shadow_burglar', accentColor: '#39FF14', buildWidth: 0.98, pauldronsTier: 2, headgearStyle: 'assassin_hood', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bandana Scrapper', values: { colorway: 'cave_raider', accentColor: '#FF9E2C', buildWidth: 0.92, pauldronsTier: 2, headgearStyle: 'bandana_mohawk', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['goblin_curved_dagger', 'thief_loot_satchel', 'dungeon_poison_vial', 'goblin_camp_watchpost'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint, makeHoodShell,
        mountPivotAtLocal, makeBonePivot, makeCanvasDecal, mountSurfaceDecal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        buildHumanoidScarf, snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['moss_cutthroat', 'shadow_burglar', 'cave_raider'], 'moss_cutthroat');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.86, 1.14, 0.98);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 1);
    const headgearStyle = pick(options.headgearStyle, ['assassin_hood', 'goggles_bare', 'bandana_mohawk'], 'assassin_hood');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.82, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        moss_cutthroat: {
            skin: '#6E9C58', tunic: '#343D33', leather: '#5A3A22', scarf: '#B83B48',
            steel: '#555F6B', brass: '#D4A24C', hair: '#262A34', eye: '#F2B632',
            poison: '#66FF3B', rope: '#B89B6A', cork: '#A67C52'
        },
        shadow_burglar: {
            skin: '#5B845A', tunic: '#272E3D', leather: '#352A26', scarf: '#6E355C',
            steel: '#495363', brass: '#B8C4D0', hair: '#232732', eye: '#FF9E2C',
            poison: '#00E5FF', rope: '#8F8472', cork: '#8F6A48'
        },
        cave_raider: {
            skin: '#7C9B48', tunic: '#633B2C', leather: '#4D2F1C', scarf: '#C9822B',
            steel: '#4A4F57', brass: '#D4A24C', hair: '#3B2820', eye: '#FF5E3A',
            poison: '#FF9E2C', rope: '#C4A570', cork: '#9E744B'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.moss_cutthroat;
    const poisonHex = resolveHex(accentColor, pal.poison);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        headCenterY: 0.42 * S * 0.46,
        torsoH: 0.44 * S,
        torsoW: 0.335 * S * buildWidth,
        torsoD: 0.235 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S,
        shoulderHalfW: 0.19 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.094 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.044 * S,
        rEye: 0.068 * 0.42 * S,
        rVial: 0.017 * S,
        rEarBase: 0.032 * S
    });

    const matSkin = makeMat('mat_goblin_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02, aoMode: 'warm' });
    const matTunic = makeMat('mat_rogue_tunic', 'primary_surface', { color: pal.tunic, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_rogue_leather', 'secondary_trim', { color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather' });
    const matScarf = makeMat('mat_rogue_scarf', 'cloth_accent', { color: pal.scarf, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matSteel = makeMat('mat_rogue_steel', 'metal_hardware', { color: pal.steel, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_rogue_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.3 });
    const matHair = makeMat('mat_goblin_hair', 'primary_surface', { color: pal.hair, roughness: 0.48, metalness: 0.04, aoBottom: 0.72 });
    const matRope = makeMat('mat_rogue_rope', 'wood_natural', { color: pal.rope, roughness: 0.84, metalness: 0.01, microKind: 'woven_basket' });
    const matCork = makeMat('mat_vial_cork', 'wood_natural', { color: pal.cork, roughness: 0.88, metalness: 0.01, microKind: 'cork' });
    const matGlass = makeMat('mat_vial_glass', 'glass_clear', {
        color: '#D8F6FF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false, renderOrder: 2
    });
    const matPoison = makeMat('mat_poison_core', 'emissive_core', {
        color: poisonHex, roughness: 0.14, metalness: 0.08,
        emissive: poisonHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: poisonHex, dayEmissiveIntensity: 0.35,
        nightEmissive: poisonHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matGuildBadge = makeCanvasDecal('mat_rogue_guild_badge', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#2B211A';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.07;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#E8C56E';
        ctx.lineWidth = w * 0.06;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(w * 0.28, h * 0.72);
        ctx.lineTo(w * 0.72, h * 0.28);
        ctx.moveTo(w * 0.72, h * 0.72);
        ctx.lineTo(w * 0.28, h * 0.28);
        ctx.stroke();
        ctx.fillStyle = '#66FF3B';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.09, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.32, metalness: 0.45 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.moss_cutthroat;
        const g = rHex(applied.accentColor, p.poison);
        if (matByName.mat_goblin_skin) matByName.mat_goblin_skin.color.set(p.skin);
        if (matByName.mat_rogue_tunic) matByName.mat_rogue_tunic.color.set(p.tunic);
        if (matByName.mat_rogue_leather) matByName.mat_rogue_leather.color.set(p.leather);
        if (matByName.mat_rogue_scarf) matByName.mat_rogue_scarf.color.set(p.scarf);
        if (matByName.mat_rogue_steel) matByName.mat_rogue_steel.color.set(p.steel);
        if (matByName.mat_rogue_brass) matByName.mat_rogue_brass.color.set(p.brass);
        if (matByName.mat_goblin_hair) matByName.mat_goblin_hair.color.set(p.hair);
        if (matByName.mat_rogue_rope) matByName.mat_rogue_rope.color.set(p.rope);
        if (matByName.mat_poison_core) {
            matByName.mat_poison_core.color.set(g);
            setDayEmissive(matByName.mat_poison_core, g, 0.35);
            setNightEmissive(matByName.mat_poison_core, g, 1.45);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, Math.max(hipSlice.rz * 2, 0.20 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('goblin_torso', torsoSpec.makeTorsoGeo(), matTunic));
    trunk.torsoPivot.add(torsoMesh);

    const vestGeo = makeConformedGarmentShell(torsoSpec, 0.015 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.016 * S, openFrontDeg: 28, lapelFlare: 0.014 * S, hemFlare: 0.022 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('rogue_leather_vest', vestGeo, matLeather)));
    vestGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.135 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('rogue_utility_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.002 * S);
    const buckleMesh = makeMesh('belt_buckle_frame', makeRoundedBox(0.058 * S, 0.050 * S, 0.020 * S, 0.008 * S, 2, 2.5), matBrass);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    const buckleGem = makeMesh('belt_buckle_gem', makeRoundedBox(0.024 * S, 0.024 * S, 0.014 * S, 0.006 * S, 2, 2.4), matPoison, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.009 * S);
    trunk.torsoPivot.add(buckleGem);

    const pouchAnchor = torsoSpec.evalOuterSurfaceAt(0.075 * S, Math.PI * 0.44, 0.016 * S);
    const pouchBody = markNamedPart(makeMesh('belt_pouch_l_body', makeRoundedBox(0.058 * S, 0.088 * S, 0.074 * S, 0.016 * S, 2, 2.4, 0.92), matLeather));
    pouchBody.position.set(pouchAnchor[0], pouchAnchor[1], pouchAnchor[2]);
    pouchBody.rotation.set(0, 0.18, 0.12);
    trunk.torsoPivot.add(pouchBody);
    const pouchFlap = makeMesh('belt_pouch_l_flap', makeRoundedBox(0.064 * S, 0.044 * S, 0.080 * S, 0.012 * S, 2, 2.4), matScarf);
    pouchFlap.position.set(pouchAnchor[0] + 0.004 * S, pouchAnchor[1] + 0.026 * S, pouchAnchor[2]);
    pouchFlap.rotation.set(0, 0.18, 0.12);
    trunk.torsoPivot.add(pouchFlap);
    const pouchClasp = makeMesh('belt_pouch_l_clasp', makeRoundedBox(0.014 * S, 0.020 * S, 0.016 * S, 0.004 * S, 2, 2.4), matBrass, false);
    pouchClasp.position.set(pouchAnchor[0] + 0.032 * S, pouchAnchor[1] + 0.008 * S, pouchAnchor[2]);
    trunk.torsoPivot.add(pouchClasp);

    const vialRackAnchor = torsoSpec.evalOuterSurfaceAt(0.085 * S, -Math.PI * 0.42, 0.012 * S);
    const vialRack = makeMesh('poison_vial_rack', makeRoundedBox(0.024 * S, 0.034 * S, 0.096 * S, 0.006 * S, 2, 2.4), matLeather);
    vialRack.position.set(vialRackAnchor[0], vialRackAnchor[1], vialRackAnchor[2]);
    trunk.torsoPivot.add(vialRack);
    const vialGlassGeo = makeLatheProfile([
        [0, 0], [L.rVial * 0.85, 0], [L.rVial, 0.012 * S], [L.rVial, 0.056 * S],
        [L.rVial * 0.55, 0.070 * S], [L.rVial * 0.65, 0.082 * S], [0, 0.082 * S]
    ], 12);
    const vialCoreGeo = makeLatheProfile([
        [0, 0.006 * S], [L.rVial * 0.72, 0.006 * S], [L.rVial * 0.78, 0.048 * S], [0, 0.048 * S]
    ], 10);
    const corkGeo = makeLatheProfile([
        [0, 0], [L.rVial * 0.44, 0], [L.rVial * 0.54, 0.018 * S], [0, 0.018 * S]
    ], 10);
    for (const [idx, dz] of [-0.024 * S, 0.024 * S].entries()) {
        const vx = vialRackAnchor[0] - 0.014 * S;
        const vy = vialRackAnchor[1] - 0.042 * S;
        const vz = vialRackAnchor[2] + dz;
        const vGlass = makeMesh(`poison_vial_glass_${idx + 1}`, vialGlassGeo, matGlass, false);
        vGlass.position.set(vx, vy, vz);
        trunk.torsoPivot.add(vGlass);
        const vCore = makeMesh(`poison_vial_core_${idx + 1}`, vialCoreGeo, matPoison, false);
        vCore.position.set(vx, vy, vz);
        trunk.torsoPivot.add(vCore);
        const vCork = makeMesh(`poison_vial_cork_${idx + 1}`, corkGeo, matCork, false);
        vCork.position.set(vx, vy + 0.076 * S, vz);
        trunk.torsoPivot.add(vCork);
    }
    vialGlassGeo.dispose();
    vialCoreGeo.dispose();
    corkGeo.dispose();

    const bandStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.86, Math.PI * 0.36, 0.004 * S);
    const bandEnd = torsoSpec.evalOuterSurfaceAt(0.10 * S, -Math.PI * 0.38, 0.004 * S);
    const bandGeo = makeTorsoConformedStrap(torsoSpec, bandStart, bandEnd, {
        mode: 'cross_chest', clearance: 0.014 * S, strapWidth: 0.042 * S, strapThick: 0.010 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('rogue_bandolier_strap', bandGeo, matLeather)));
    bandGeo.dispose();

    const badgePos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.62, 0.24, 0.018 * S);
    const badgeDiskGeo = makeLatheProfile([[0, -0.006 * S], [0.030 * S, -0.006 * S], [0.032 * S, 0], [0.028 * S, 0.008 * S], [0, 0.008 * S]], 16);
    const badgeDisk = makeMesh('rogue_guild_medallion', badgeDiskGeo, matBrass);
    badgeDisk.rotation.set(Math.PI * 0.5, 0, -0.22);
    badgeDisk.position.set(badgePos[0], badgePos[1], badgePos[2]);
    trunk.torsoPivot.add(badgeDisk);
    mountSurfaceDecal('decal_rogue_guild_emblem', badgeDisk, matGuildBadge, [0.050 * S, 0.050 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });
    badgeDiskGeo.dispose();

    for (const [kIdx, frac] of [0.30, 0.44, 0.58].entries()) {
        const kPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * (0.28 + frac * 0.60), (frac - 0.44) * 1.15, 0.020 * S);
        const hilt = makeMesh(`throwing_knife_hilt_${kIdx + 1}`, makeRoundedBox(0.016 * S, 0.048 * S, 0.014 * S, 0.004 * S, 2, 2.4), matSteel, false);
        hilt.position.set(kPos[0], kPos[1], kPos[2]);
        hilt.rotation.set(0, (frac - 0.44) * 0.9, -0.55);
        trunk.torsoPivot.add(hilt);
    }

    const backSlice = torsoSpec.evalOuterAtY(L.torsoH * 0.42, 0.004 * S);
    const packZ = -(backSlice.rz + 0.046 * S);
    const rollPackGeo = makeLatheProfile([
        [0, -0.105 * S], [0.044 * S, -0.105 * S], [0.048 * S, -0.085 * S],
        [0.048 * S, 0.085 * S], [0.044 * S, 0.105 * S], [0, 0.105 * S]
    ], 14);
    const rollPack = markNamedPart(makeMesh('back_thief_bedroll', rollPackGeo, matTunic));
    rollPack.rotation.z = Math.PI * 0.5;
    rollPack.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.34), packZ);
    trunk.upperTorsoHost.add(rollPack);
    rollPackGeo.dispose();

    for (const [sIdx, sx] of [-0.062 * S, 0.062 * S].entries()) {
        const strapRing = makeMesh(`back_bedroll_strap_${sIdx + 1}`, new THREE.TorusGeometry(0.050 * S, 0.007 * S, 8, 16), matLeather);
        strapRing.rotation.y = Math.PI * 0.5;
        strapRing.position.set(sx, trunk.toUpperTorsoY(L.torsoH * 0.34), packZ);
        trunk.upperTorsoHost.add(strapRing);
    }

    const ropeCoil = makeMesh('back_grappling_rope_coil', new THREE.TorusGeometry(0.042 * S, 0.012 * S, 8, 16), matRope);
    ropeCoil.position.set(-0.048 * S, trunk.toUpperTorsoY(L.torsoH * 0.56), packZ + 0.008 * S);
    ropeCoil.rotation.set(0.18, -0.15, 0.25);
    trunk.upperTorsoHost.add(ropeCoil);

    const hookShaft = makeMesh('back_grappling_hook_shaft', new THREE.CylinderGeometry(0.007 * S, 0.008 * S, 0.095 * S, 8), matSteel);
    hookShaft.position.set(0.055 * S, trunk.toUpperTorsoY(L.torsoH * 0.58), packZ + 0.004 * S);
    hookShaft.rotation.z = -0.32;
    trunk.upperTorsoHost.add(hookShaft);
    for (const [pIdx, ang] of [0, Math.PI * 0.66, -Math.PI * 0.66].entries()) {
        const prongGeo = makeTaperedTube([
            [0, 0, 0],
            [Math.cos(ang) * 0.028 * S, 0.012 * S, Math.sin(ang) * 0.028 * S],
            [Math.cos(ang) * 0.036 * S, -0.014 * S, Math.sin(ang) * 0.036 * S]
        ], [0.007 * S, 0.005 * S, 0.002 * S], 6, 6);
        const prong = makeMesh(`back_grappling_prong_${pIdx + 1}`, prongGeo, matSteel, false);
        prong.position.set(0.068 * S, trunk.toUpperTorsoY(L.torsoH * 0.61), packZ + 0.004 * S);
        trunk.upperTorsoHost.add(prong);
        prongGeo.dispose();
    }

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.062 * S, 0.115 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarGeo = makeLatheProfile([
        [0.062 * S, 0], [0.088 * S, 0], [0.094 * S, 0.022 * S], [0.072 * S, 0.038 * S], [0.062 * S, 0.038 * S]
    ], 16);
    const collarMesh = makeMesh('rogue_neck_collar', collarGeo, matLeather);
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.014 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    const headMesh = markNamedPart(makeMesh('goblin_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headCenterY, 0);
    trunk.headPivot.add(headMesh);

    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: L.rEye, irisColor: pal.eye, pupilShape: 'slit', highlightStyle: 'anime_dual',
            showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -L.rEye * 0.22
        });

        const browStart = evalVinylHeadPoint(L.headH, sgn * 10, 10, 0.008 * S);
        const browEnd = evalVinylHeadPoint(L.headH, sgn * 32, 16, 0.006 * S);
        const browGeo = makeTaperedTube([
            [browStart[0], L.headCenterY + browStart[1], browStart[2]],
            [browEnd[0], L.headCenterY + browEnd[1], browEnd[2]]
        ], [0.011 * S, 0.007 * S], 6, 8);
        trunk.headPivot.add(makeMesh(`goblin_brow_${sgn > 0 ? 'l' : 'r'}`, browGeo, matHair, false));
        browGeo.dispose();
    }

    const faceRes = buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin, lip: matLeather, nose: matSkin }, {
        headH: L.headH, noseStyle: 'feral_snout', mouthStyle: 'tusked_jaw', attachMorphs: true
    });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earBase = evalVinylHeadPoint(L.headH, sgn * 88, 2, -0.014 * S);
        const earPivot = makeBonePivot(`ear_${side}_pivot`, trunk.headPivot, [earBase[0], L.headCenterY + earBase[1], earBase[2]], {
            role: 'ear_twitch', kind: 'rigid_pivot', order: 'XYZ', axes: ['y', 'z'],
            limitsDeg: { y: [-24, 24], z: [-22, 22] }
        });
        const earGeo = makeTaperedTube([
            [0, 0, 0],
            [sgn * 0.075 * S, 0.018 * S, -0.026 * S],
            [sgn * 0.155 * S, 0.044 * S, -0.058 * S],
            [sgn * 0.225 * S, 0.064 * S, -0.088 * S]
        ], [L.rEarBase, L.rEarBase * 0.82, L.rEarBase * 0.46, 0.005 * S], 10, 10, {
            profile: 'blade_lock', aspect: 0.62, normalHint: [0, 1, 0]
        });
        earPivot.add(markNamedPart(makeMesh(`goblin_ear_${side}`, earGeo, matSkin)));
        earGeo.dispose();

        if (side === 'l') {
            for (const [rIdx, frac] of [0.46, 0.64].entries()) {
                const ring = makeMesh(`ear_ring_l_${rIdx + 1}`, new THREE.TorusGeometry(0.016 * S, 0.004 * S, 6, 12), matBrass, false);
                ring.position.set(sgn * (0.20 * S * frac), 0.045 * S * frac - 0.012 * S, -0.072 * S * frac);
                ring.rotation.set(0.2, 0.4, 0);
                earPivot.add(ring);
            }
        } else {
            const stud = makeMesh('ear_stud_r', makeRoundedBox(0.014 * S, 0.014 * S, 0.014 * S, 0.004 * S, 2, 2.4), matSteel, false);
            stud.position.set(sgn * 0.12 * S, 0.026 * S, -0.044 * S);
            earPivot.add(stud);
        }
    }

    if (headgearStyle === 'assassin_hood') {
        const underHair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { underHelmet: true });
        underHair.group.position.set(0, L.headCenterY, 0);
        trunk.headPivot.add(underHair.group);

        const hoodGeo = makeHoodShell(L.headH, {
            style: 'assassin_cowl', expand: 1.075, faceOpenHalfWDeg: 56,
            browPeak: 0.028 * S, browOverhang: 0.018 * S, tailLength: 0.16 * S, tailDroop: 0.05 * S
        });
        const hoodMesh = markNamedPart(makeMesh('rogue_assassin_hood', hoodGeo, matTunic));
        hoodMesh.position.set(0, L.headCenterY, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();

        const hoodPinPos = evalVinylHeadPoint(L.headH, 0, 56, 0.036 * S);
        const hoodPin = makeMesh('hood_brow_clasp', makeRoundedBox(0.028 * S, 0.018 * S, 0.016 * S, 0.005 * S, 2, 2.4), matBrass, false);
        hoodPin.position.set(hoodPinPos[0], L.headCenterY + hoodPinPos[1], hoodPinPos[2]);
        trunk.headPivot.add(hoodPin);
    } else if (headgearStyle === 'goggles_bare') {
        const hair = buildStylizedHairstyle(L.headH, 'mohawk', matHair, { hasTail: true, claspMat: matBrass });
        hair.group.position.set(0, L.headCenterY, 0);
        trunk.headPivot.add(hair.group);

        const strapPts = [];
        for (let i = 0; i <= 16; i++) {
            const az = -180 + i * 22.5;
            const pt = evalVinylHeadPoint(L.headH, az, 26, 0.012 * S);
            strapPts.push([pt[0], L.headCenterY + pt[1], pt[2]]);
        }
        const strapGeo = makeTaperedTube(strapPts, 0.014 * S, 18, 8, { profile: 'strap', aspect: 1.8, closed: true });
        trunk.headPivot.add(makeMesh('goggles_head_strap', strapGeo, matLeather));
        strapGeo.dispose();

        const rLens = 0.038 * S;
        const bezelGeo = makeLatheProfile([
            [rLens * 0.78, 0], [rLens, 0], [rLens * 1.06, 0.022 * S], [rLens * 0.82, 0.026 * S], [rLens * 0.78, 0.026 * S]
        ], 16);
        const lensGeo = makeLatheProfile([[0, 0], [rLens * 0.80, 0], [rLens * 0.78, 0.012 * S], [0, 0.018 * S]], 14);
        for (const sgn of [-1, 1]) {
            const gPos = evalVinylHeadPoint(L.headH, sgn * 20, 27, 0.010 * S);
            const bezel = markNamedPart(makeMesh(`goggle_bezel_${sgn > 0 ? 'l' : 'r'}`, bezelGeo, matBrass));
            bezel.position.set(gPos[0], L.headCenterY + gPos[1], gPos[2]);
            bezel.rotation.set(Math.PI * 0.34, sgn * 0.32, 0);
            trunk.headPivot.add(bezel);
            const lens = makeMesh(`goggle_lens_${sgn > 0 ? 'l' : 'r'}`, lensGeo, matPoison, false);
            lens.position.set(gPos[0], L.headCenterY + gPos[1], gPos[2]);
            lens.rotation.set(Math.PI * 0.34, sgn * 0.32, 0);
            trunk.headPivot.add(lens);
        }
        bezelGeo.dispose();
        lensGeo.dispose();
    } else {
        const hair = buildStylizedHairstyle(L.headH, 'mohawk', matHair, { hasTail: false, claspMat: matBrass });
        hair.group.position.set(0, L.headCenterY, 0);
        trunk.headPivot.add(hair.group);

        const bandPts = [];
        for (let i = 0; i <= 16; i++) {
            const az = -180 + i * 22.5;
            const pt = evalVinylHeadPoint(L.headH, az, 22, 0.013 * S);
            bandPts.push([pt[0], L.headCenterY + pt[1], pt[2]]);
        }
        const bandGeo2 = makeTaperedTube(bandPts, 0.018 * S, 18, 8, { profile: 'strap', aspect: 2.1, closed: true });
        trunk.headPivot.add(markNamedPart(makeMesh('rogue_head_bandana', bandGeo2, matScarf)));
        bandGeo2.dispose();

        const knotPt = evalVinylHeadPoint(L.headH, 180, 18, 0.020 * S);
        const knot = makeMesh('bandana_knot', makeRoundedBox(0.044 * S, 0.036 * S, 0.036 * S, 0.012 * S, 2, 2.5), matScarf);
        knot.position.set(knotPt[0], L.headCenterY + knotPt[1], knotPt[2]);
        trunk.headPivot.add(knot);
        for (const [tIdx, sx] of [-0.022 * S, 0.026 * S].entries()) {
            const tailGeo = makeTaperedTube([
                [knotPt[0], L.headCenterY + knotPt[1], knotPt[2]],
                [knotPt[0] + sx, L.headCenterY + knotPt[1] - 0.055 * S, knotPt[2] - 0.045 * S],
                [knotPt[0] + sx * 1.9, L.headCenterY + knotPt[1] - 0.135 * S, knotPt[2] - 0.075 * S]
            ], [0.018 * S, 0.014 * S, 0.006 * S], 8, 6, { profile: 'ribbon', aspect: 0.35 });
            trunk.headPivot.add(makeMesh(`bandana_tail_${tIdx + 1}`, tailGeo, matScarf));
            tailGeo.dispose();
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matTunic, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.055 * S, rJoint: 0.046 * S, rEnd: 0.040 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const bracerGeo = makeConformedLimbCuff(arm, { clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.006 * S });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`rogue_bracer_${side}`, bracerGeo, matLeather)));
        bracerGeo.dispose();

        const studBar = makeMesh(`bracer_guard_${side}`, makeRoundedBox(0.024 * S, 0.088 * S, 0.016 * S, 0.005 * S, 2, 2.4), matSteel, false);
        studBar.position.set(sgn * 0.050 * S, -L.lowerArmLen * 0.50, 0);
        arm.lowerAttachFrame.add(studBar);

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier === 1 && side === 'l') {
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.115 * S, 0.115 * S, 0.018 * S, 2.8 / (0.115 * S), 1.4 / (0.115 * S), { oval: 0.72 }), 0.10);
            const pCap = makeMesh('shoulder_leather_guard_l', pGeo, matLeather);
            pCap.rotation.set(-Math.PI * 0.5, 0, -0.44);
            pCap.position.set(L.shoulderHalfW + 0.024 * S, trunk.toUpperTorsoY(L.shoulderLocalY + 0.052 * S), 0);
            trunk.upperTorsoHost.add(pCap);
            pGeo.dispose();
        } else if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.015 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.118 * S * (0.86 + pauldronsTier * 0.12);
            const pH = 0.128 * S;
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, pH, 0.022 * S, 2.8 / Math.max(0.05, pW), 1.4 / Math.max(0.05, pH), { oval: 0.72 }), 0.14);
            const pMesh = markNamedPart(makeMesh(`pauldron_plate_${side}`, pGeo, pauldronsTier >= 3 ? matSteel : matLeather));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const pRim = makeMesh(`pauldron_rivet_${side}`, makeRoundedBox(0.020 * S, 0.016 * S, 0.020 * S, 0.005 * S, 2, 2.4), matBrass, false);
            pRim.position.set(sgn * (pW * 0.42), 0.044 * S, 0);
            pPivot.add(pRim);

            if (pauldronsTier >= 3) {
                const spikeGeo = makeLatheProfile([[0, 0], [0.014 * S, 0], [0.006 * S, 0.038 * S], [0, 0.054 * S]], 8);
                for (const [spIdx, sz] of [-0.026 * S, 0.026 * S].entries()) {
                    const spike = makeMesh(`pauldron_spike_${side}_${spIdx + 1}`, spikeGeo, matBrass, false);
                    spike.position.set(sgn * (pW * 0.48), 0.038 * S, sz);
                    spike.rotation.z = -sgn * 0.55;
                    pPivot.add(spike);
                }
                spikeGeo.dispose();
            }
        }
    }

    let legRRef = null;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matTunic, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.066 * S, rJoint: 0.054 * S, rEnd: 0.046 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, {
            ...leg.jointSpecs.upper,
            limitsDeg: { x: [-48, 48], y: [-24, 24], z: side === 'l' ? [-14, 34] : [-34, 14] }
        });
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, { leather: matLeather, sole: matHair, hardware: matBrass }, {
            leg, soleH: L.soleH, scale: S
        });

        if (side === 'r') {
            legRRef = leg;
            const thighBandGeo = makeConformedLimbCuff(leg, {
                segment: 'upper', yStartFrac: 0.30, yEndFrac: 0.56, clearance: 0.012 * S, flareTop: 0.004 * S, flareBot: 0.004 * S
            });
            leg.upperAttachFrame.add(makeMesh('thigh_holster_strap_r', thighBandGeo, matLeather));
            thighBandGeo.dispose();

            const sheathGeo = makeRoundedBox(0.026 * S, 0.135 * S, 0.044 * S, 0.008 * S, 2, 2.4, 0.74);
            const sheath = markNamedPart(makeMesh('thigh_dagger_sheath_r', sheathGeo, matLeather));
            sheath.position.set(-0.072 * S, -L.upperLegLen * 0.44, 0.008 * S);
            sheath.rotation.x = 0.16;
            leg.upperAttachFrame.add(sheath);
            sheathGeo.dispose();

            const sheathTip = makeMesh('thigh_sheath_chape_r', makeRoundedBox(0.022 * S, 0.032 * S, 0.032 * S, 0.006 * S, 2, 2.4, 0.68), matBrass, false);
            sheathTip.position.set(-0.072 * S, -L.upperLegLen * 0.44 - 0.064 * S, -0.002 * S);
            sheathTip.rotation.x = 0.16;
            leg.upperAttachFrame.add(sheathTip);
        }
    }

    buildHumanoidScarf(torsoSpec, trunk, matScarf, {
        scale: S, side: 'r', tailLen: 0.44 * S, tailFlareZ: -0.09 * S, tasselMat: matBrass
    });

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.68), -L.torsoD * 0.54], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear', 'ammo_quiver'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [L.torsoW * 0.54, 0.08 * S, 0.03 * S], [0, 0, 0], {
        accepts: ['pickup', 'prop_small']
    });
    if (legRRef) {
        addSocket('thigh_holster_r', legRRef.upperBone, [-0.086 * S, -L.upperLegLen * 0.36, 0.012 * S], [0.16, 0, 0], {
            accepts: ['weapon_melee']
        });
    }
    if (faceRes && faceRes.jawPivot) {
        addSocket('mouth_fx', faceRes.jawPivot, [0, 0, 0.095 * S], [0, 0, 0], {
            accepts: ['vfx_breath']
        });
    }

    addAutoCollider(animGroup, { name: 'col_goblin_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number((L.upperLegLen + L.lowerLegLen + L.soleH).toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            upperLegLength: Number(L.upperLegLen.toFixed(4)),
            lowerLegLength: Number(L.lowerLegLen.toFixed(4)),
            upperArmLength: Number(L.upperArmLen.toFixed(4)),
            lowerArmLength: Number(L.lowerArmLen.toFixed(4))
        }
    });
}