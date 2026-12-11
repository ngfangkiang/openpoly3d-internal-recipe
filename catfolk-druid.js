// Asset: catfolk_druid | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl-chibi catfolk druid with articulated feline ears, skinned tail, layered leaf-robes,
// asymmetric herb satchel & bandolier, dorsal spirit-totem core, and selectable druid headgear.

export const meta = {
    id: 'catfolk_druid',
    name: 'Catfolk Druid',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'catfolk', 'druid', 'mage', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'emerald_grove', options: ['emerald_grove', 'autumn_amber', 'moonlit_sage'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.18, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'antler_circlet', options: ['none', 'antler_circlet', 'ranger_hood'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Emerald Grove', values: { colorway: 'emerald_grove', accentColor: '', buildWidth: 1.0, pauldronsTier: 2, headgearStyle: 'antler_circlet', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Sprout Initiate', values: { colorway: 'emerald_grove', accentColor: '', buildWidth: 0.88, pauldronsTier: 1, headgearStyle: 'none', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Elder Archdruid', values: { colorway: 'autumn_amber', accentColor: '', buildWidth: 1.18, pauldronsTier: 3, headgearStyle: 'antler_circlet', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Moonlit Sage', values: { colorway: 'moonlit_sage', accentColor: '#00E5FF', buildWidth: 1.0, pauldronsTier: 2, headgearStyle: 'ranger_hood', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Autumn Hood', values: { colorway: 'autumn_amber', accentColor: '#FF9E2C', buildWidth: 0.94, pauldronsTier: 1, headgearStyle: 'ranger_hood', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['druid_gnarled_oak_staff', 'moss_spirit_familiar', 'herbalist_alchemy_satchel', 'ancient_grove_shrine'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint, makeHoodShell,
        makeBonePivot, makeOffsetGroup, makeCanvasDecal, mountSurfaceDecal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeSkinnedTube, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['emerald_grove', 'autumn_amber', 'moonlit_sage'], 'emerald_grove');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.18, 1.0);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['none', 'antler_circlet', 'ranger_hood'], 'antler_circlet');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        emerald_grove: {
            fur: '#EBC8A4', earInner: '#F29A8E', tunic: '#2E6F40', leaf: '#56A846',
            leather: '#5A3A22', bark: '#6E4726', brass: '#D4A24C', hair: '#4B2E1E',
            gem: '#48E58B', iris: '#46C96E'
        },
        autumn_amber: {
            fur: '#E6B98A', earInner: '#F09080', tunic: '#9C4A2B', leaf: '#C87D32',
            leather: '#4E311E', bark: '#5C3A21', brass: '#E2B454', hair: '#3B2318',
            gem: '#FF9E2C', iris: '#E59A28'
        },
        moonlit_sage: {
            fur: '#D6D0C8', earInner: '#E59AA8', tunic: '#2B4257', leaf: '#3B7A75',
            leather: '#352B36', bark: '#463E4D', brass: '#B8C4D0', hair: '#262A34',
            gem: '#00E5FF', iris: '#38D9F5'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.emerald_grove;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.44 * S,
        torsoW: 0.34 * S * buildWidth,
        torsoD: 0.24 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S,
        shoulderHalfW: 0.195 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.095 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.044 * S,
        rNeck: 0.056 * S,
        rVial: 0.022 * S,
        rTotemRing: 0.125 * S
    });

    const matFur = makeMat('mat_druid_fur', 'organic_skin', { color: pal.fur, roughness: 0.46, metalness: 0.02 });
    const matEarInner = makeMat('mat_druid_ear_inner', 'organic_skin', { color: pal.earInner, roughness: 0.44, metalness: 0.02 });
    const matTunic = makeMat('mat_druid_tunic', 'cloth_accent', { color: pal.tunic, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeaf = makeMat('mat_druid_leaf', 'cloth_accent', { color: pal.leaf, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_druid_leather', 'secondary_trim', { color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather' });
    const matBark = makeMat('mat_druid_bark', 'wood_natural', { color: pal.bark, roughness: 0.76, metalness: 0.02, microKind: 'bark' });
    const matBrass = makeMat('mat_druid_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88, hdrClearcoat: 0.32 });
    const matHair = makeMat('mat_druid_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matGem = makeMat('mat_druid_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.10,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.4 : 0.28,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.28,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.4,
        nightUseAccent: true
    });
    const matGlass = makeMat('mat_druid_glass', 'glass_clear', {
        color: '#C8F0FF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.52, depthWrite: false
    });

    const matRuneDecal = makeCanvasDecal('decal_druid_rune', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.42;
        ctx.fillStyle = '#3B2616';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E6C26E';
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.84, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#6CF09C';
        ctx.lineWidth = w * 0.045;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(cx, cy + r * 0.48);
        ctx.quadraticCurveTo(cx - r * 0.36, cy, cx, cy - r * 0.52);
        ctx.quadraticCurveTo(cx + r * 0.36, cy, cx, cy + r * 0.48);
        ctx.moveTo(cx, cy + r * 0.46);
        ctx.lineTo(cx, cy - r * 0.42);
        ctx.stroke();
    }, { size: 256, clipCircle: true, roughness: 0.38, metalness: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.emerald_grove;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_druid_fur) matByName.mat_druid_fur.color.set(p.fur);
        if (matByName.mat_druid_ear_inner) matByName.mat_druid_ear_inner.color.set(p.earInner);
        if (matByName.mat_druid_tunic) matByName.mat_druid_tunic.color.set(p.tunic);
        if (matByName.mat_druid_leaf) matByName.mat_druid_leaf.color.set(p.leaf);
        if (matByName.mat_druid_leather) matByName.mat_druid_leather.color.set(p.leather);
        if (matByName.mat_druid_bark) matByName.mat_druid_bark.color.set(p.bark);
        if (matByName.mat_druid_brass) matByName.mat_druid_brass.color.set(p.brass);
        if (matByName.mat_druid_hair) matByName.mat_druid_hair.color.set(p.hair);
        if (matByName.mat_druid_gem) {
            matByName.mat_druid_gem.color.set(g);
            setDayEmissive(matByName.mat_druid_gem, g, 0.28);
            setNightEmissive(matByName.mat_druid_gem, g, 1.4);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    // ---- Pelvis & Layered Torso Garments ----
    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, Math.max(hipSlice.rz * 2, 0.20 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matLeather));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.016 * S, hemFlare: 0.026 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('druid_tunic', tunicGeo, matTunic)));
    tunicGeo.dispose();

    const mantleGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.56, L.torsoH * 0.95, {
        clearance: 0.008 * S, thickness: 0.014 * S, openFrontDeg: 44, lapelFlare: 0.012 * S, hemFlare: 0.018 * S
    });
    const mantleMesh = markNamedPart(makeMesh('druid_mantle', mantleGeo, matLeaf));
    mantleMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(mantleMesh);
    mantleGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.06 * S, 0.145 * S, {
        overOuterGarment: true, thickness: 0.016 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('druid_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.102 * S, 0, 0.003 * S);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.052 * S, 0.024 * S, 0.010 * S, 2, 2.5), 0.12);
    const buckle = makeMesh('belt_buckle', buckleGeo, matBrass, false);
    buckle.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckle);
    buckleGeo.dispose();

    const beltGemGeo = makeLatheProfile([[0, -0.016 * S], [0.016 * S, 0], [0, 0.016 * S]], 8);
    const beltGem = makeMesh('belt_gem', beltGemGeo, matGem, false);
    beltGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.012 * S);
    beltGem.rotation.x = Math.PI * 0.5;
    trunk.torsoPivot.add(beltGem);
    beltGemGeo.dispose();

    // Front botanical leaf-tabard hanging from belt center
    const tabardGeo = makeCurvedPatch(0.115 * S, 0.20 * S, 0.014 * S, 1.8 / Math.max(0.05, 0.115 * S), 0.3 / Math.max(0.05, 0.20 * S), { oval: 0.55 });
    const frontTabard = makeMesh('front_leaf_tabard', tabardGeo, matLeaf);
    frontTabard.position.set(0, -0.03 * S, Math.max(hipSlice.rz, 0.10 * S) + 0.032 * S);
    frontTabard.rotation.x = -0.10;
    trunk.hipsPivot.add(frontTabard);
    tabardGeo.dispose();

    // ---- Asymmetric Bandolier Strap & Rune Medallion ----
    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 0.85, 0.008 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -1.15, 0.008 * S);
    const strapGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.010 * S, strapWidth: 0.038 * S, strapThick: 0.010 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('bandolier_strap', strapGeo, matLeather)));
    strapGeo.dispose();

    const medalPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.68, 0.34, 0.012 * S);
    const medalGeo = makeLatheProfile([
        [0, -0.010 * S], [0.034 * S, -0.010 * S], [0.038 * S, 0], [0.034 * S, 0.010 * S], [0, 0.010 * S]
    ], 16);
    const chestMedal = makeMesh('chest_medallion', medalGeo, matBrass);
    chestMedal.position.set(medalPos[0], trunk.toUpperTorsoY(medalPos[1]), medalPos[2]);
    chestMedal.rotation.set(Math.PI * 0.5, 0, -0.22);
    trunk.upperTorsoHost.add(chestMedal);
    medalGeo.dispose();

    mountSurfaceDecal('chest_rune_decal', chestMedal, matRuneDecal, [0.058 * S, 0.058 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // ---- Asymmetric Hip Herb Satchel, Potion Vial & Scroll Case ----
    const satchelX = pelvisW * 0.5 + 0.034 * S;
    const satchelGeo = makeRoundedBox(0.072 * S, 0.115 * S, 0.095 * S, 0.018 * S, 2, 2.3, 0.94);
    const satchel = markNamedPart(makeMesh('herb_satchel', satchelGeo, matLeather));
    satchel.position.set(satchelX, 0.02 * S, 0.015 * S);
    satchel.rotation.z = -0.14;
    trunk.hipsPivot.add(satchel);
    satchelGeo.dispose();

    const flapGeo = makeRoundedBox(0.080 * S, 0.048 * S, 0.102 * S, 0.014 * S, 2, 2.4);
    const satchelFlap = makeMesh('satchel_flap', flapGeo, matBark);
    satchelFlap.position.set(satchelX + 0.005 * S, 0.062 * S, 0.015 * S);
    satchelFlap.rotation.z = -0.14;
    trunk.hipsPivot.add(satchelFlap);
    flapGeo.dispose();

    const claspGeo = makeRoundedBox(0.018 * S, 0.024 * S, 0.026 * S, 0.004 * S, 2, 2.4);
    const satchelClasp = makeMesh('satchel_clasp', claspGeo, matBrass, false);
    satchelClasp.position.set(satchelX + 0.040 * S, 0.038 * S, 0.015 * S);
    trunk.hipsPivot.add(satchelClasp);
    claspGeo.dispose();

    const vialX = satchelX - 0.010 * S;
    const vialZ = 0.088 * S;
    const vialGeo = makeLatheProfile([
        [0, -0.030 * S], [L.rVial, -0.022 * S], [L.rVial, 0.008 * S],
        [L.rVial * 0.55, 0.022 * S], [L.rVial * 0.65, 0.032 * S], [0, 0.032 * S]
    ], 12);
    const potionVial = makeMesh('potion_vial', vialGeo, matGlass, false);
    potionVial.position.set(vialX, 0.032 * S, vialZ);
    potionVial.rotation.set(0.18, 0, -0.16);
    trunk.hipsPivot.add(potionVial);
    vialGeo.dispose();

    const liquidGeo = makeLatheProfile([
        [0, -0.024 * S], [L.rVial * 0.78, -0.018 * S], [L.rVial * 0.78, 0.002 * S], [0, 0.002 * S]
    ], 10);
    const potionLiquid = makeMesh('potion_liquid', liquidGeo, matGem, false);
    potionLiquid.position.set(vialX, 0.032 * S, vialZ);
    potionLiquid.rotation.set(0.18, 0, -0.16);
    trunk.hipsPivot.add(potionLiquid);
    liquidGeo.dispose();

    const corkMesh = makeMesh('potion_cork', new THREE.CylinderGeometry(L.rVial * 0.46, L.rVial * 0.38, 0.016 * S, 8), matBark, false);
    corkMesh.position.set(vialX + 0.006 * S, 0.068 * S, vialZ + 0.006 * S);
    corkMesh.rotation.set(0.18, 0, -0.16);
    trunk.hipsPivot.add(corkMesh);

    const scrollGeo = makeLatheProfile([
        [0, -0.085 * S], [0.024 * S, -0.085 * S], [0.024 * S, 0.085 * S], [0, 0.085 * S]
    ], 10);
    const scrollCase = makeMesh('scroll_case', scrollGeo, matBark);
    scrollCase.position.set(-(pelvisW * 0.5 + 0.018 * S), 0.045 * S, -0.065 * S);
    scrollCase.rotation.set(0.32, 0.25, 0.85);
    trunk.hipsPivot.add(scrollCase);
    scrollGeo.dispose();

    for (const sgn of [-1, 1]) {
        const capMesh = makeMesh(`scroll_cap_${sgn > 0 ? 'top' : 'bot'}`, new THREE.CylinderGeometry(0.027 * S, 0.027 * S, 0.018 * S, 10), matBrass, false);
        capMesh.position.set(
            -(pelvisW * 0.5 + 0.018 * S) - sgn * 0.062 * S,
            0.045 * S + sgn * 0.052 * S,
            -0.065 * S + sgn * 0.018 * S
        );
        capMesh.rotation.set(0.32, 0.25, 0.85);
        trunk.hipsPivot.add(capMesh);
    }

    // ---- Back-View Focal Anchor: Dorsal Spirit-Totem Ring & Core ----
    const backZ = -(L.torsoD * 0.5 + 0.048 * S);
    const totemY = trunk.toUpperTorsoY(L.torsoH * 0.62);
    const totemPts = [];
    for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        totemPts.push([Math.cos(a) * L.rTotemRing, Math.sin(a) * L.rTotemRing, 0]);
    }
    const totemRingGeo = makeTaperedTube(totemPts, 0.018 * S, 24, 8, { closed: true });
    const totemRing = markNamedPart(makeMesh('dorsal_totem_ring', totemRingGeo, matBark));
    totemRing.position.set(0, totemY, backZ);
    trunk.upperTorsoHost.add(totemRing);
    totemRingGeo.dispose();

    const packBaseGeo = makeRoundedBox(0.15 * S, 0.14 * S, 0.065 * S, 0.020 * S, 2, 2.4);
    const packBase = makeMesh('dorsal_herb_pack', packBaseGeo, matLeather);
    packBase.position.set(0, totemY - 0.05 * S, backZ + 0.028 * S);
    trunk.upperTorsoHost.add(packBase);
    packBaseGeo.dispose();

    const corePivot = makeBonePivot('core_pivot', trunk.upperTorsoHost, [0, totemY, backZ - 0.010 * S], {
        role: 'energy_core', kind: 'skinned_bone', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.8 }
    });
    const coreGeo = makeLatheProfile([
        [0, -0.052 * S], [0.032 * S, -0.012 * S], [0.036 * S, 0.012 * S], [0, 0.058 * S]
    ], 6);
    const coreMesh = markNamedPart(makeMesh('totem_core_crystal', coreGeo, matGem, false));
    corePivot.add(coreMesh);
    coreGeo.dispose();

    for (const sgn of [-1, 1]) {
        const leafPts = [
            [sgn * L.rTotemRing * 0.72, totemY + 0.05 * S, backZ],
            [sgn * (L.rTotemRing + 0.055 * S), totemY + 0.12 * S, backZ - 0.018 * S],
            [sgn * (L.rTotemRing + 0.095 * S), totemY + 0.17 * S, backZ - 0.030 * S]
        ];
        const leafGeo = makeTaperedTube(leafPts, [0.014 * S, 0.026 * S, 0.004 * S], 10, 6, { profile: 'blade_lock', widthHint: [0, 0, 1] });
        trunk.upperTorsoHost.add(makeMesh(`totem_leaf_${sgn > 0 ? 'l' : 'r'}`, leafGeo, matLeaf));
        leafGeo.dispose();
    }

    // ---- Neck, Collar, Head & Catfolk Facial Features ----
    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(L.rNeck, L.rNeck * 1.12, 0.115 * S, 12), matFur);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarGeo = makeLatheProfile([
        [0, -0.022 * S], [0.095 * S, -0.022 * S], [0.118 * S, 0.006 * S],
        [0.088 * S, 0.026 * S], [0.068 * S, 0.020 * S], [0, 0.020 * S]
    ], 14);
    const neckCollar = makeMesh('neck_leaf_collar', collarGeo, matLeaf);
    neckCollar.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.006 * S), 0);
    trunk.upperTorsoHost.add(neckCollar);
    collarGeo.dispose();

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matFur));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.066 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: pal.iris, pupilShape: 'slit', highlightStyle: 'anime_dual',
            showLash: true, showEyelid: true, eyelidColor: pal.fur, skinMat: matFur
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });

        const blushGeo = makeLatheProfile([[0, -0.006 * S], [0.022 * S, 0], [0, 0.006 * S]], 10, [1.3, 0.7, 1.0]);
        const blush = makeMesh(`cheek_blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matEarInner, false);
        snapToSurface(blush, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 31, elevationDeg: -14, normalOffset: -0.002 * S });
        blushGeo.dispose();

        for (let wi = 0; wi < 2; wi++) {
            const wEl = -12 - wi * 7;
            const wBase = evalVinylHeadPoint(L.headH, sgn * 38, wEl, -0.008 * S);
            const wTip = evalVinylHeadPoint(L.headH, sgn * 56, wEl - 3, 0.036 * S);
            const wGeo = makeTaperedTube([
                [wBase[0], wBase[1] + L.headH * 0.46, wBase[2]],
                [wTip[0], wTip[1] + L.headH * 0.46, wTip[2]]
            ], [0.0045 * S, 0.0018 * S], 6, 6);
            trunk.headPivot.add(makeMesh(`whisker_${sgn > 0 ? 'l' : 'r'}_${wi + 1}`, wGeo, matHair, false));
            wGeo.dispose();
        }
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matFur, nose: matEarInner }, {
        headH: L.headH, noseStyle: 'vinyl_button', mouthStyle: 'cat_omega'
    });

    // ---- Articulated Catfolk Ears (ear_l_pivot / ear_r_pivot) ----
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earAnchor = evalVinylHeadPoint(L.headH, sgn * 46, 52, -0.018 * S);
        const earPivot = makeBonePivot(`ear_${side}_pivot`, trunk.headPivot, [earAnchor[0], earAnchor[1] + L.headH * 0.46, earAnchor[2]], {
            role: 'ear_twitch', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-20, 25], z: side === 'l' ? [-25, 20] : [-20, 25] }
        });
        const earOffset = makeOffsetGroup(earPivot, `ear_${side}_offset`, { rot: [0.16, sgn * 0.24, -sgn * 0.42] });

        const outerEarGeo = makeTaperedTube(
            [[0, -0.015 * S, 0], [0, 0.065 * S, 0.006 * S], [0, 0.145 * S, -0.008 * S]],
            [0.056 * S, 0.038 * S, 0.006 * S], 10, 8, { profile: 'd_trim', aspect: 0.72, normalHint: [0, 0, -1] }
        );
        earOffset.add(markNamedPart(makeMesh(`cat_ear_outer_${side}`, outerEarGeo, matFur)));
        outerEarGeo.dispose();

        const innerEarGeo = makeTaperedTube(
            [[0, 0.005 * S, 0.016 * S], [0, 0.062 * S, 0.020 * S], [0, 0.118 * S, 0.006 * S]],
            [0.036 * S, 0.024 * S, 0.004 * S], 8, 6, { profile: 'd_trim', aspect: 0.55, normalHint: [0, 0, -1] }
        );
        earOffset.add(makeMesh(`cat_ear_inner_${side}`, innerEarGeo, matEarInner, false));
        innerEarGeo.dispose();

        const tuftGeo = makeTaperedTube(
            [[0, 0.132 * S, -0.006 * S], [sgn * 0.010 * S, 0.175 * S, -0.016 * S]],
            [0.010 * S, 0.002 * S], 6, 6
        );
        earOffset.add(makeMesh(`cat_ear_tuft_${side}`, tuftGeo, matHair, false));
        tuftGeo.dispose();
    }

    // ---- Hairstyle & Headgear ----
    const underHood = headgearStyle === 'ranger_hood';
    const hair = buildStylizedHairstyle(L.headH, 'mage_waves', matHair, {
        hasAhoge: !underHood, underHelmet: underHood
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    if (headgearStyle === 'antler_circlet') {
        const circPts = [];
        for (let i = 0; i < 16; i++) {
            const az = (i / 16) * 360 - 180;
            const pt = evalVinylHeadPoint(L.headH, az, 36, 0.016 * S);
            circPts.push([pt[0], pt[1] + L.headH * 0.46, pt[2]]);
        }
        const circGeo = makeTaperedTube(circPts, 0.014 * S, 24, 8, { closed: true });
        trunk.headPivot.add(markNamedPart(makeMesh('druid_circlet', circGeo, matBark)));
        circGeo.dispose();

        const browGemPos = evalVinylHeadPoint(L.headH, 0, 36, 0.024 * S);
        const browGemGeo = makeLatheProfile([[0, -0.024 * S], [0.018 * S, 0], [0, 0.026 * S]], 6);
        const browGem = makeMesh('circlet_gem', browGemGeo, matGem, false);
        browGem.position.set(browGemPos[0], browGemPos[1] + L.headH * 0.46, browGemPos[2]);
        trunk.headPivot.add(browGem);
        browGemGeo.dispose();

        for (const sgn of [-1, 1]) {
            const aBase = evalVinylHeadPoint(L.headH, sgn * 28, 44, 0.010 * S);
            const bx = aBase[0];
            const by = aBase[1] + L.headH * 0.46;
            const bz = aBase[2];
            const mainAntlerGeo = makeTaperedTube([
                [bx, by, bz],
                [bx + sgn * 0.055 * S, by + 0.085 * S, bz - 0.012 * S],
                [bx + sgn * 0.105 * S, by + 0.165 * S, bz - 0.032 * S]
            ], [0.014 * S, 0.010 * S, 0.004 * S], 10, 6);
            trunk.headPivot.add(makeMesh(`druid_antler_${sgn > 0 ? 'l' : 'r'}`, mainAntlerGeo, matBark));
            mainAntlerGeo.dispose();

            const tineGeo = makeTaperedTube([
                [bx + sgn * 0.048 * S, by + 0.078 * S, bz - 0.010 * S],
                [bx + sgn * 0.028 * S, by + 0.145 * S, bz + 0.020 * S]
            ], [0.009 * S, 0.003 * S], 8, 6);
            trunk.headPivot.add(makeMesh(`druid_antler_tine_${sgn > 0 ? 'l' : 'r'}`, tineGeo, matBark));
            tineGeo.dispose();

            const budGeo = makeLatheProfile([[0, -0.012 * S], [0.010 * S, 0], [0, 0.014 * S]], 6);
            const bud = makeMesh(`antler_leaf_bud_${sgn > 0 ? 'l' : 'r'}`, budGeo, matLeaf, false);
            bud.position.set(bx + sgn * 0.068 * S, by + 0.105 * S, bz - 0.008 * S);
            bud.rotation.z = -sgn * 0.55;
            trunk.headPivot.add(bud);
            budGeo.dispose();
        }
    } else if (headgearStyle === 'ranger_hood') {
        const hoodGeo = makeHoodShell(L.headH, {
            style: 'mage_deep', faceOpenHalfWDeg: 56, tailLength: 0.24 * S, neckDrapeDrop: 0.08 * S
        });
        const hoodMesh = markNamedPart(makeMesh('druid_hood', hoodGeo, matTunic));
        hoodMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();

        const hoodClaspGeo = makeRoundedBox(0.042 * S, 0.030 * S, 0.020 * S, 0.006 * S, 2, 2.4);
        const hoodClasp = makeMesh('hood_clasp', hoodClaspGeo, matBrass, false);
        hoodClasp.position.set(0, 0.015 * S, L.headRz * 0.58);
        trunk.headPivot.add(hoodClasp);
        hoodClaspGeo.dispose();
    }

    // ---- Skinned Catfolk Tail (tail_pivot -> tail_1..3_bone) ----
    const tailPivot = makeBonePivot('tail_pivot', trunk.hipsPivot, [0, 0.035 * S, -(hipSlice.rz + 0.006 * S)], {
        role: 'tail_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 35], y: [-45, 45], z: [-20, 20] }
    });
    const tailPts = [
        [0, 0, 0.015 * S],
        [0, -0.065 * S, -0.14 * S],
        [0.022 * S, -0.025 * S, -0.29 * S],
        [0.038 * S, 0.115 * S, -0.37 * S],
        [0.028 * S, 0.225 * S, -0.34 * S]
    ];
    const tailRig = makeSkinnedTube('cat_tail', tailPts, [0.036 * S, 0.032 * S, 0.030 * S, 0.034 * S, 0.024 * S], matFur, {
        boneCount: 3, bonePrefix: 'tail', parent: tailPivot, pinRoot: true, tubularSeg: 18, radialSeg: 10
    });
    for (let i = 0; i < tailRig.bones.length; i++) {
        registerJoint(tailRig.bones[i], {
            role: 'tail_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-25, 30], y: [-35, 35], z: [-20, 20] }
        });
    }
    const tailTipGeo = makeLatheProfile([[0, -0.018 * S], [0.026 * S, 0], [0, 0.038 * S]], 10);
    const tailTip = makeMesh('tail_tip_tuft', tailTipGeo, matHair, false);
    tailTip.position.set(tailRig.tipLocalPos[0], tailRig.tipLocalPos[1], tailRig.tipLocalPos[2]);
    tailRig.tipBone.add(tailTip);
    tailTipGeo.dispose();

    const tailRingGeo = makeLatheProfile([
        [0.028 * S, -0.010 * S], [0.036 * S, -0.010 * S], [0.036 * S, 0.010 * S], [0.028 * S, 0.010 * S]
    ], 12);
    const tailRing = makeMesh('tail_brass_ring', tailRingGeo, matBrass, false);
    tailRing.position.set(0, -0.03 * S, -0.06 * S);
    tailRing.rotation.x = Math.PI * 0.42;
    tailRig.bones[0].add(tailRing);
    tailRingGeo.dispose();

    // ---- Arms, Bark Bracers, Pauldrons & Mitten Paws ----
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matTunic, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.058 * S, rJoint: 0.048 * S, rEnd: 0.042 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const bracerGeo = makeConformedLimbCuff(arm, {
            clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.006 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`bracer_${side}`, bracerGeo, matBark));
        bracerGeo.dispose();

        const bandGeo = makeConformedLimbCuff(arm, {
            yStartFrac: 0.42, yEndFrac: 0.58, clearance: 0.020 * S, flareTop: 0.004 * S, flareBot: 0.004 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`bracer_band_${side}`, bandGeo, matBrass, false));
        bandGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matFur, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = makeBonePivot(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0
            ], {
                role: 'pauldron_hinge', kind: 'skinned_bone', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.125 * S * (0.86 + pauldronsTier * 0.12);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.135 * S, 0.022 * S, 2.8 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.135 * S), { oval: 0.72 }), 0.12);
            const pOffset = makeOffsetGroup(pPivot, `pauldron_${side}_offset`, { rot: [-Math.PI * 0.5, 0, -sgn * 0.42], pos: [sgn * (pW * 0.34), 0.022 * S, 0] });
            pOffset.add(markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matBark)));
            pGeo.dispose();

            const leafTrimGeo = makeCurvedPatch(pW * 0.78, 0.085 * S, 0.012 * S, 2.4 / Math.max(0.05, pW * 0.78), 1.2 / Math.max(0.05, 0.085 * S), { oval: 0.65 });
            const leafTrim = makeMesh(`pauldron_leaf_${side}`, leafTrimGeo, matLeaf);
            leafTrim.position.set(0, 0.008 * S, 0.016 * S);
            pOffset.add(leafTrim);
            leafTrimGeo.dispose();

            if (pauldronsTier >= 3) {
                const crestGeo = makeTaperedTube([
                    [0, -0.02 * S, 0.018 * S],
                    [sgn * 0.028 * S, 0.025 * S, 0.048 * S],
                    [sgn * 0.052 * S, 0.052 * S, 0.068 * S]
                ], [0.014 * S, 0.010 * S, 0.004 * S], 8, 6);
                pOffset.add(makeMesh(`pauldron_crest_${side}`, crestGeo, matBark));
                crestGeo.dispose();

                const pGemGeo = makeLatheProfile([[0, -0.014 * S], [0.013 * S, 0], [0, 0.016 * S]], 6);
                const pGem = makeMesh(`pauldron_gem_${side}`, pGemGeo, matGem, false);
                pGem.position.set(0, 0.010 * S, 0.026 * S);
                pOffset.add(pGem);
                pGemGeo.dispose();
            }
        }
    }

    // ---- Legs, Knee Leaf-Guards & Druid Boots ----
    const legLimScale = roleProfile.limitsScale || 1.0;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLeather, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        const upperSpec = { ...leg.jointSpecs.upper };
        if (upperSpec.limitsDeg && upperSpec.limitsDeg.x) {
            upperSpec.limitsDeg = {
                ...upperSpec.limitsDeg,
                x: [Math.round(upperSpec.limitsDeg.x[0] * legLimScale), Math.round(upperSpec.limitsDeg.x[1] * legLimScale)]
            };
        }
        registerJoint(leg.upperBone, upperSpec);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneeGeo = makeCurvedPatch(0.072 * S, 0.078 * S, 0.014 * S, 3.0 / Math.max(0.04, 0.072 * S), 1.4 / Math.max(0.04, 0.078 * S), { oval: 0.65 });
        const kneeLeaf = makeMesh(`knee_leaf_${side}`, kneeGeo, matLeaf);
        kneeLeaf.position.set(0, -L.upperLegLen * 0.92, 0.062 * S);
        leg.upperAttachFrame.add(kneeLeaf);
        kneeGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matBark, hardware: matBrass
        }, { leg, soleH: L.soleH, scale: S });
    }

    // ---- Mandatory & Role-Specific Sockets ----
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [satchelX + 0.02 * S, 0.02 * S, 0.015 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tome']
    });
    addSocket('familiar_perch', trunk.upperTorsoHost, [L.shoulderHalfW * 0.88, trunk.toUpperTorsoY(L.shoulderLocalY + 0.09 * S), 0], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    // ---- Analytical Colliders ----
    addAutoCollider(animGroup, { name: 'col_char_body', type: 'capsule', parentNode: animGroup, layer: 'character' });
    addCollider({
        name: 'col_char_head', type: 'sphere', parentNode: trunk.headPivot,
        center: [0, L.headH * 0.46, 0], radius: L.headRx * 1.05, layer: 'character'
    });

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