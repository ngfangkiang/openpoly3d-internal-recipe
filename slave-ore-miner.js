// Asset: slave_ore_miner | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl-Chibi Dungeon Ore Miner with Iron Shackles, Harness, Back Ore Hod & 2-Bone IK Biped Rig
export const meta = {
    id: 'slave_ore_miner',
    name: 'Slave Ore Miner',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.50, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'miner', 'dungeon', 'cave_mining', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'iron_pit', options: ['iron_pit', 'copper_deep', 'obsidian_vein'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.08, min: 0.90, max: 1.24, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 1, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'bandana', options: ['bandana', 'miner_helm', 'bare'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Pit Miner', values: { colorway: 'iron_pit', accentColor: '', buildWidth: 1.08, pauldronsTier: 1, headgearStyle: 'bandana', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Tunnel Scavenger', values: { colorway: 'iron_pit', accentColor: '', buildWidth: 0.90, pauldronsTier: 1, headgearStyle: 'bare', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Ore Hauler', values: { colorway: 'copper_deep', accentColor: '#FF9E2C', buildWidth: 1.24, pauldronsTier: 3, headgearStyle: 'miner_helm', nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Deep Shaft Glow', values: { colorway: 'obsidian_vein', accentColor: '#00E5FF', buildWidth: 1.08, pauldronsTier: 2, headgearStyle: 'miner_helm', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Forged Captive', values: { colorway: 'copper_deep', accentColor: '#FF9E2C', buildWidth: 1.14, pauldronsTier: 2, headgearStyle: 'bandana', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['iron_mining_pickaxe', 'dungeon_ore_cart', 'glowing_crystal_vein', 'cave_timber_support'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        makeFaceted, bakeConvexEdgeHighlight, makeVinylHead, makeBonePivot,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeHelmetShell, evalVinylHeadPoint,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['iron_pit', 'copper_deep', 'obsidian_vein'], 'iron_pit');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.90, 1.24, 1.08);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 1);
    const headgearStyle = pick(options.headgearStyle, ['bandana', 'miner_helm', 'bare'], 'bandana');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        iron_pit: { tunic: '#8E7D68', pants: '#4B453E', leather: '#5A3A22', wood: '#7D5430', iron: '#3E4550', brass: '#C99746', skin: '#EAB996', hair: '#322620', bandana: '#A8423B', stone: '#68707A', ore: '#FF9E2C' },
        copper_deep: { tunic: '#7A6855', pants: '#3F3A36', leather: '#633B20', wood: '#8A5B34', iron: '#4A4744', brass: '#D48A42', skin: '#E5B28C', hair: '#3B2820', bandana: '#C46A2B', stone: '#6C645E', ore: '#FFB74D' },
        obsidian_vein: { tunic: '#545B66', pants: '#2F343D', leather: '#3B2D24', wood: '#5E422B', iron: '#353C47', brass: '#9FAAB8', skin: '#E2B494', hair: '#252933', bandana: '#355A7A', stone: '#4A525E', ore: '#00E5FF' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.iron_pit;
    const oreHex = resolveHex(accentColor, pal.ore);

    const L = strictLayout({
        S,
        headH: 0.42 * S, headRx: 0.22 * S, headRz: 0.204 * S,
        torsoH: 0.44 * S, torsoW: 0.35 * S * buildWidth, torsoD: 0.245 * S,
        hipY: 0.68 * S, torsoLocalY: 0.08 * S, chestLocalY: 0.18 * S, neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S, shoulderHalfW: 0.20 * S * buildWidth,
        upperArmLen: 0.22 * S, lowerArmLen: 0.21 * S,
        hipSpreadX: 0.096 * S * buildWidth, upperLegLen: 0.32 * S, lowerLegLen: 0.32 * S, soleH: 0.044 * S,
        rEye: 0.064 * 0.42 * S,
        rCollar: 0.082 * S,
        hodW: 0.24 * S * (0.95 + pauldronsTier * 0.04),
        hodH: 0.30 * S,
        hodD: 0.17 * S
    });

    const matSkin = makeMat('mat_miner_skin', 'organic_skin', { color: pal.skin, roughness: 0.45, metalness: 0.02 });
    const matTunic = makeMat('mat_miner_tunic', 'cloth_accent', { color: pal.tunic, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold' });
    const matPants = makeMat('mat_miner_pants', 'primary_surface', { color: pal.pants, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matBandana = makeMat('mat_miner_bandana', 'cloth_accent', { color: pal.bandana, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_miner_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matWood = makeMat('mat_miner_wood', 'wood_natural', { color: pal.wood, roughness: 0.75, metalness: 0.03, microKind: 'wood' });
    const matIron = makeMat('mat_miner_iron', 'metal_hardware', { color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal' });
    const matBrass = makeMat('mat_miner_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, hdrClearcoat: 0.30 });
    const matHair = makeMat('mat_miner_hair', 'primary_surface', { color: pal.hair, roughness: 0.48, metalness: 0.04, aoBottom: 0.72 });
    const matStone = makeMat('mat_miner_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.04, microKind: 'stone' });
    const matBlush = makeMat('mat_miner_blush', 'organic_skin', { color: '#E88B7D', roughness: 0.52, metalness: 0.0 });
    const matOreGlow = makeMat('mat_miner_ore_glow', 'emissive_core', {
        color: oreHex, roughness: 0.14, metalness: 0.14,
        emissive: oreHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
        dayEmissive: oreHex, dayEmissiveIntensity: 0.24, nightEmissive: oreHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const decalMineTag = makeCanvasDecal('decal_mine_tag', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#3B2B1E';
        ctx.fillRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = '#C99746';
        ctx.lineWidth = 8;
        ctx.strokeRect(16, 16, w - 32, h - 32);
        ctx.fillStyle = '#E8D8B8';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('PIT-07', w * 0.5, h * 0.42, w - 48);
        ctx.fillStyle = '#D48A42';
        ctx.font = 'bold 30px sans-serif';
        ctx.fillText('ORE GANG', w * 0.5, h * 0.72, w - 48);
    }, { width: 256, height: 192, roughness: 0.78, metalness: 0.04 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.iron_pit;
        const g = rHex(applied.accentColor, p.ore);
        if (matByName.mat_miner_tunic) matByName.mat_miner_tunic.color.set(p.tunic);
        if (matByName.mat_miner_pants) matByName.mat_miner_pants.color.set(p.pants);
        if (matByName.mat_miner_bandana) matByName.mat_miner_bandana.color.set(p.bandana);
        if (matByName.mat_miner_leather) matByName.mat_miner_leather.color.set(p.leather);
        if (matByName.mat_miner_wood) matByName.mat_miner_wood.color.set(p.wood);
        if (matByName.mat_miner_iron) matByName.mat_miner_iron.color.set(p.iron);
        if (matByName.mat_miner_brass) matByName.mat_miner_brass.color.set(p.brass);
        if (matByName.mat_miner_stone) matByName.mat_miner_stone.color.set(p.stone);
        if (matByName.mat_miner_ore_glow) {
            matByName.mat_miner_ore_glow.color.set(g);
            setDayEmissive(matByName.mat_miner_ore_glow, g, 0.24);
            setNightEmissive(matByName.mat_miner_ore_glow, g, 1.45);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, Math.max(hipSlice.rz * 2, 0.205 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matPants);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matSkin));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.015 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.016 * S, openFrontDeg: 22, lapelFlare: 0.012 * S, hemFlare: 0.022 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_tunic', tunicGeo, matTunic)));
    tunicGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.145 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.10 * S, 0, 0.004 * S);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.052 * S, 0.024 * S, 0.008 * S, 2, 2.4), 0.10);
    const buckle = makeMesh('char_belt_buckle', buckleGeo, matIron, false);
    buckle.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckle);
    buckleGeo.dispose();

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 0.72, 0.004 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -1.15, 0.004 * S);
    const strapGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.018 * S, strapWidth: 0.044 * S, strapThick: 0.012 * S, inBackMountSpace: false
    });
    const chestStrap = markNamedPart(makeMesh('chest_harness_strap', strapGeo, matLeather));
    chestStrap.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(chestStrap);
    strapGeo.dispose();

    const claspPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.62, 0.22, 0.012 * S);
    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.046 * S, 0.022 * S, 0.008 * S, 2, 2.4), 0.12);
    const harnessClasp = makeMesh('harness_clasp_front', claspGeo, matBrass, false);
    harnessClasp.position.set(claspPos[0], trunk.toUpperTorsoY(claspPos[1]), claspPos[2]);
    trunk.upperTorsoHost.add(harnessClasp);
    claspGeo.dispose();

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.064 * S, 0.115 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarProfile = [
        [L.rCollar * 0.80, -0.022 * S], [L.rCollar, -0.022 * S], [L.rCollar * 1.05, 0],
        [L.rCollar, 0.022 * S], [L.rCollar * 0.80, 0.022 * S], [L.rCollar * 0.78, 0], [L.rCollar * 0.80, -0.022 * S]
    ];
    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile(collarProfile, 18), 0.10);
    const ironCollar = markNamedPart(makeMesh('neck_iron_collar', collarGeo, matIron));
    ironCollar.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.005 * S), 0.006 * S);
    ironCollar.rotation.x = 0.12;
    trunk.upperTorsoHost.add(ironCollar);
    collarGeo.dispose();

    const frontRingGeo = new THREE.TorusGeometry(0.024 * S, 0.007 * S, 8, 14);
    const frontRing = makeMesh('collar_shackle_ring', frontRingGeo, matIron, false);
    frontRing.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.024 * S), L.rCollar + 0.014 * S);
    frontRing.rotation.y = Math.PI * 0.5;
    trunk.upperTorsoHost.add(frontRing);

    const linkGeo = new THREE.TorusGeometry(0.018 * S, 0.0058 * S, 8, 12);
    const chain1 = makeMesh('collar_chain_1', linkGeo, matIron, false);
    chain1.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.052 * S), L.rCollar + 0.022 * S);
    chain1.rotation.set(0.18, 0.1, 0.08);
    trunk.upperTorsoHost.add(chain1);

    const chain2 = makeMesh('collar_chain_2', linkGeo, matIron, false);
    chain2.position.set(0.004 * S, trunk.toUpperTorsoY(L.torsoH - 0.078 * S), L.rCollar + 0.026 * S);
    chain2.rotation.set(0.24, Math.PI * 0.5 + 0.15, -0.1);
    trunk.upperTorsoHost.add(chain2);

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.09 * S, Math.PI * 0.52, 0.028 * S);
    const pouchGeo = makeRoundedBox(0.088 * S, 0.12 * S, 0.115 * S, 0.022 * S, 2, 2.4, 0.92);
    const orePouch = markNamedPart(makeMesh('ore_pouch_l', pouchGeo, matLeather));
    orePouch.position.set(pouchPos[0], pouchPos[1], pouchPos[2]);
    orePouch.rotation.z = -0.14;
    trunk.hipsPivot.add(orePouch);
    pouchGeo.dispose();

    const flapGeo = makeRoundedBox(0.094 * S, 0.036 * S, 0.12 * S, 0.012 * S, 2, 2.3);
    const pouchFlap = makeMesh('ore_pouch_flap_l', flapGeo, matTunic);
    pouchFlap.position.set(0.004 * S, 0.052 * S, 0);
    orePouch.add(pouchFlap);
    flapGeo.dispose();

    mountSurfaceDecal('ore_pouch_tag_decal', orePouch, decalMineTag, [0.064 * S, 0.048 * S], {
        face: '+x', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, -0.012 * S]
    });

    const pouchOreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.IcosahedronGeometry(0.024 * S, 0)), 0.14);
    const pouchOre1 = makeMesh('pouch_ore_1', pouchOreGeo, matOreGlow, false);
    pouchOre1.position.set(0.006 * S, 0.072 * S, 0.018 * S);
    pouchOre1.rotation.set(0.4, 0.7, 0.2);
    orePouch.add(pouchOre1);
    const pouchOre2 = makeMesh('pouch_ore_2', pouchOreGeo, matStone, false);
    pouchOre2.position.set(-0.006 * S, 0.068 * S, -0.018 * S);
    pouchOre2.rotation.set(-0.3, 1.2, 0.5);
    orePouch.add(pouchOre2);
    pouchOreGeo.dispose();

    const hookPos = torsoSpec.evalOuterSurfaceAt(0.10 * S, -Math.PI * 0.52, 0.016 * S);
    const hookMesh = makeMesh('belt_pick_hook_r', frontRingGeo, matIron, false);
    hookMesh.position.set(hookPos[0], hookPos[1], hookPos[2]);
    hookMesh.rotation.set(0.2, 0, Math.PI * 0.5);
    trunk.hipsPivot.add(hookMesh);

    const hodGroup = makeBonePivot('ore_hod_root', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.56), -(L.torsoD * 0.50 + L.hodD * 0.44)], null);
    const hodBodyGeo = makeRoundedBox(L.hodW, L.hodH, L.hodD, 0.026 * S, 2, 2.3, 1.16);
    const hodBody = markNamedPart(makeMesh('ore_hod_frame', hodBodyGeo, matWood));
    hodGroup.add(hodBody);
    hodBodyGeo.dispose();

    const hodRimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hodW * 1.16, 0.032 * S, L.hodD * 1.14, 0.010 * S, 2, 2.4), 0.10);
    const hodRim = makeMesh('ore_hod_rim', hodRimGeo, matIron);
    hodRim.position.set(0, L.hodH * 0.46, 0);
    hodGroup.add(hodRim);
    hodRimGeo.dispose();

    const hodBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hodW * 1.08, 0.026 * S, L.hodD * 1.08, 0.008 * S, 2, 2.4), 0.10);
    const hodBand = makeMesh('ore_hod_band', hodBandGeo, matIron);
    hodBand.position.set(0, -L.hodH * 0.16, 0);
    hodGroup.add(hodBand);
    hodBandGeo.dispose();

    for (const sgn of [-1, 1]) {
        const slatGeo = makeRoundedBox(0.028 * S, L.hodH * 0.94, 0.022 * S, 0.006 * S, 2, 2.3);
        const slat = makeMesh(`ore_hod_slat_${sgn > 0 ? 'l' : 'r'}`, slatGeo, matLeather);
        slat.position.set(sgn * L.hodW * 0.34, 0, -L.hodD * 0.48);
        hodGroup.add(slat);
        slatGeo.dispose();

        const hodStrapGeo = makeRoundedBox(0.032 * S, 0.044 * S, 0.075 * S, 0.008 * S, 2, 2.3);
        const hodStrap = makeMesh(`ore_hod_strap_${sgn > 0 ? 'l' : 'r'}`, hodStrapGeo, matLeather);
        hodStrap.position.set(sgn * L.hodW * 0.36, L.hodH * 0.30, L.hodD * 0.46);
        hodGroup.add(hodStrap);
        hodStrapGeo.dispose();
    }

    const oreOffsets = [
        { pos: [-0.048 * S, L.hodH * 0.52, 0.015 * S], r: 0.046 * S, glow: true, rot: [0.3, 0.8, 0.2] },
        { pos: [0.052 * S, L.hodH * 0.50, -0.012 * S], r: 0.044 * S, glow: false, rot: [0.9, 0.2, 0.6] },
        { pos: [0.005 * S, L.hodH * 0.56, -0.022 * S], r: 0.050 * S, glow: true, rot: [-0.4, 1.1, 0.3] },
        { pos: [-0.012 * S, L.hodH * 0.50, 0.034 * S], r: 0.038 * S, glow: false, rot: [0.6, -0.5, 0.8] }
    ];
    oreOffsets.forEach((cfg, idx) => {
        const rockGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(cfg.r, 0)), 0.15);
        const rock = makeMesh(`hod_ore_${idx + 1}`, rockGeo, cfg.glow ? matOreGlow : matStone);
        rock.position.set(cfg.pos[0], cfg.pos[1], cfg.pos[2]);
        rock.rotation.set(cfg.rot[0], cfg.rot[1], cfg.rot[2]);
        hodGroup.add(rock);
        rockGeo.dispose();
    });

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: L.rEye, irisColor: oreHex, pupilShape: 'round', highlightStyle: 'anime_dual',
            showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -L.rEye * 0.22 });

        const blushGeo = new THREE.SphereGeometry(0.026 * L.headH, 10, 8);
        blushGeo.scale(1.35, 0.72, 0.35);
        const blush = makeMesh(`cheek_blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        snapToSurface(blush, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.002 * S });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH,
        noseStyle: roleProfile.noseStyle || 'broad_veteran',
        mouthStyle: roleProfile.mouthStyle || 'stoic_line'
    });

    const hair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, {
        underHelmet: headgearStyle === 'miner_helm',
        hasAhoge: headgearStyle === 'bare'
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    if (headgearStyle === 'miner_helm') {
        const helmCfg = {
            style: 'hard_hat', expand: 1.09, crownExpand: 1.12, sideExpand: 1.08, backExpand: 1.09,
            wallThick: 0.018 * S, brimWidth: 0.044 * S, crownRidge: 0.022 * S
        };
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.12);
        const helmMesh = markNamedPart(makeMesh('miner_hard_hat', helmGeo, matBrass));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const lampPt = evalVinylHeadPoint(L.headH, 0, 26, 0.036 * S);
        const lampHousingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.024 * S], [0.038 * S, -0.024 * S], [0.044 * S, 0.010 * S],
            [0.038 * S, 0.022 * S], [0, 0.022 * S]
        ], 14), 0.12);
        const lampHousing = markNamedPart(makeMesh('miner_headlamp_housing', lampHousingGeo, matIron));
        lampHousing.position.set(lampPt[0], lampPt[1] + L.headH * 0.46, lampPt[2]);
        lampHousing.rotation.x = Math.PI * 0.5 - 0.16;
        trunk.headPivot.add(lampHousing);
        lampHousingGeo.dispose();

        const lampLensGeo = new THREE.SphereGeometry(0.030 * S, 12, 10);
        lampLensGeo.scale(1.0, 0.42, 1.0);
        const lampLens = makeMesh('miner_headlamp_lens', lampLensGeo, matOreGlow, false);
        lampLens.position.set(0, 0.020 * S, 0);
        lampHousing.add(lampLens);
        lampLensGeo.dispose();
    } else if (headgearStyle === 'bandana') {
        const bandPts = [];
        for (let i = 0; i < 20; i++) {
            const deg = (i / 20) * 360;
            const rad = (deg * Math.PI) / 180;
            const el = 24 + 5 * Math.cos(rad);
            const pt = evalVinylHeadPoint(L.headH, deg, el, 0.016 * S);
            bandPts.push([pt[0], pt[1] + L.headH * 0.46, pt[2]]);
        }
        const bandGeo = makeTaperedTube(bandPts, 0.026 * S, 24, 8, { profile: 'strap', aspect: 0.42, closed: true });
        trunk.headPivot.add(markNamedPart(makeMesh('miner_bandana_wrap', bandGeo, matBandana)));
        bandGeo.dispose();

        const knotPt = evalVinylHeadPoint(L.headH, 180, 18, 0.024 * S);
        const knotGeo = makeRoundedBox(0.052 * S, 0.044 * S, 0.038 * S, 0.014 * S, 2, 2.4);
        const knotMesh = makeMesh('bandana_knot', knotGeo, matBandana);
        knotMesh.position.set(knotPt[0], knotPt[1] + L.headH * 0.46, knotPt[2]);
        trunk.headPivot.add(knotMesh);
        knotGeo.dispose();

        for (const sgn of [-1, 1]) {
            const tailPts = [
                [knotPt[0], knotPt[1] + L.headH * 0.46, knotPt[2]],
                [knotPt[0] + sgn * 0.042 * S, knotPt[1] + L.headH * 0.46 - 0.052 * S, knotPt[2] - 0.036 * S],
                [knotPt[0] + sgn * 0.072 * S, knotPt[1] + L.headH * 0.46 - 0.118 * S, knotPt[2] - 0.058 * S]
            ];
            const tailGeo = makeTaperedTube(tailPts, [0.022 * S, 0.026 * S, 0.014 * S], 10, 6, { profile: 'ribbon', aspect: 0.35 });
            trunk.headPivot.add(makeMesh(`bandana_tail_${sgn > 0 ? 'l' : 'r'}`, tailGeo, matBandana));
            tailGeo.dispose();
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matSkin, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.060 * S, rJoint: 0.050 * S, rEnd: 0.044 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const sleeveGeo = makeConformedLimbCuff(arm, { segment: 'upper', yStartFrac: 0.04, yEndFrac: 0.62, clearance: 0.014 * S, flareTop: 0.008 * S, flareBot: 0.012 * S });
        arm.upperAttachFrame.add(makeMesh(`sleeve_cuff_${side}`, sleeveGeo, matTunic));
        sleeveGeo.dispose();

        const shackleGeo = bakeConvexEdgeHighlight(makeConformedLimbCuff(arm, { segment: 'lower', yStartFrac: 0.56, yEndFrac: 0.90, clearance: 0.016 * S, flareTop: 0.008 * S, flareBot: 0.008 * S }), 0.12);
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`shackle_cuff_${side}`, shackleGeo, matIron)));
        shackleGeo.dispose();

        const wLink1 = makeMesh(`shackle_link_${side}_1`, linkGeo, matIron, false);
        wLink1.position.set(sgn * 0.064 * S, -L.lowerArmLen * 0.76, 0.006 * S);
        wLink1.rotation.set(0.2, 0.1, sgn * 0.45);
        arm.lowerAttachFrame.add(wLink1);

        const wLink2 = makeMesh(`shackle_link_${side}_2`, linkGeo, matIron, false);
        wLink2.position.set(sgn * 0.074 * S, -L.lowerArmLen * 0.89, 0.010 * S);
        wLink2.rotation.set(0.1, Math.PI * 0.5, sgn * 0.30);
        arm.lowerAttachFrame.add(wLink2);

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, { lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = makeBonePivot(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0], {
                role: 'pauldron_hinge', kind: 'skinned_bone', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 40] } : { z: [-40, 10] }
            });
            const pW = 0.125 * S * (0.86 + pauldronsTier * 0.12);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.135 * S, 0.022 * S, 2.7 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.135 * S), { oval: 0.72 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matIron));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            if (pauldronsTier >= 3) {
                const trimGeo = bakeConvexEdgeHighlight(makeRoundedBox(pW * 0.72, 0.026 * S, 0.088 * S, 0.008 * S, 2, 2.4), 0.12);
                const trimMesh = makeMesh(`pauldron_plate_${side}`, trimGeo, matBrass);
                trimMesh.position.set(sgn * (pW * 0.40), 0.044 * S, 0);
                trimMesh.rotation.z = -sgn * 0.34;
                pPivot.add(trimMesh);
                trimGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matPants, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.070 * S, rJoint: 0.058 * S, rEnd: 0.050 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        if (side === 'l') {
            const ankleCuffGeo = bakeConvexEdgeHighlight(makeConformedLimbCuff(leg, { segment: 'lower', yStartFrac: 0.46, yEndFrac: 0.68, clearance: 0.015 * S, flareTop: 0.008 * S, flareBot: 0.008 * S }), 0.12);
            leg.lowerAttachFrame.add(makeMesh('ankle_shackle_l', ankleCuffGeo, matIron));
            ankleCuffGeo.dispose();
            const aLink = makeMesh('ankle_chain_l', linkGeo, matIron, false);
            aLink.position.set(0.076 * S, -L.lowerLegLen * 0.62, 0);
            aLink.rotation.set(0.15, 0.2, 0.4);
            leg.lowerAttachFrame.add(aLink);
        }

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matIron, hardware: matBrass
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    frontRingGeo.dispose();
    linkGeo.dispose();

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.62), -(L.torsoD * 0.52 + L.hodD * 0.92)], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [pouchPos[0] + 0.04 * S, pouchPos[1], pouchPos[2]], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tool']
    });
    addAutoCollider(animGroup, { name: 'col_char_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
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