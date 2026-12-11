// Asset: corrupted_paladin_boss | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Archetype: humanoid_character | Rig: biped_humanoid | Pivot: bottom-center

export const meta = {
    id: 'corrupted_paladin_boss',
    name: 'Corrupted Paladin Boss',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.56, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'boss_enemy', 'equippable_sockets', 'facial_morphs', 'articulated_visor'],
    sceneTags: ['character', 'paladin', 'boss', 'corrupted', 'dark_fantasy', 'knight', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'void_oathbreaker', options: ['void_oathbreaker', 'blight_crusader', 'ashen_inquisitor'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.12, min: 0.96, max: 1.28, step: 0.08 },
        pauldronsTier: { type: 'number', group: 'structure', default: 3, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'horned_visor', options: ['horned_visor', 'crowned_helm', 'bare_oathbreaker'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Void Oathbreaker', values: { colorway: 'void_oathbreaker', accentColor: '', buildWidth: 1.12, pauldronsTier: 3, headgearStyle: 'horned_visor', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Fallen Squire', values: { colorway: 'ashen_inquisitor', accentColor: '', buildWidth: 0.96, pauldronsTier: 1, headgearStyle: 'bare_oathbreaker', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Blight Overlord', values: { colorway: 'blight_crusader', accentColor: '', buildWidth: 1.28, pauldronsTier: 3, headgearStyle: 'crowned_helm', nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Abyssal Awakening', values: { colorway: 'void_oathbreaker', accentColor: '#FF3B6B', buildWidth: 1.12, pauldronsTier: 2, headgearStyle: 'horned_visor', nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Ashen Inquisitor', values: { colorway: 'ashen_inquisitor', accentColor: '#00E5FF', buildWidth: 1.04, pauldronsTier: 2, headgearStyle: 'crowned_helm', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['corrupted_greatsword', 'oathbreaker_tower_shield', 'abyssal_paladin_throne', 'blighted_cathedral_gate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint,
        makeHelmetShell, makeHelmetVisor, mountPivotAtLocal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot, buildHumanoidCape,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['void_oathbreaker', 'blight_crusader', 'ashen_inquisitor'], 'void_oathbreaker');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.96, 1.28, 1.12);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 3);
    const headgearStyle = pick(options.headgearStyle, ['horned_visor', 'crowned_helm', 'bare_oathbreaker'], 'horned_visor');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        void_oathbreaker: { armor: '#323742', darkIron: '#232730', brass: '#C69B4B', cloth: '#6E233A', leather: '#452E22', skin: '#D9C8C2', hair: '#262A34', horn: '#4D453E', core: '#FF3B6B' },
        blight_crusader: { armor: '#3B443E', darkIron: '#262C28', brass: '#B89852', cloth: '#2B4B3E', leather: '#4A3828', skin: '#CCD0C6', hair: '#2C2824', horn: '#5A5546', core: '#38E878' },
        ashen_inquisitor: { armor: '#49505C', darkIron: '#2C313A', brass: '#C8B99B', cloth: '#592B2B', leather: '#3F2D25', skin: '#E2D6CE', hair: '#2B303C', horn: '#524D4A', core: '#00E5FF' }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.void_oathbreaker;
    const coreHex = resolveHex(accentColor, pal.core);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.45 * S,
        torsoW: 0.35 * S * buildWidth,
        torsoD: 0.25 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.19 * S,
        neckLocalY: 0.46 * S,
        shoulderLocalY: 0.38 * S,
        shoulderHalfW: 0.20 * S * buildWidth,
        upperArmLen: 0.225 * S,
        lowerArmLen: 0.215 * S,
        hipSpreadX: 0.098 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.046 * S
    });

    const matArmor = makeMat('mat_paladin_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, hdrClearcoat: 0.30, microKind: 'metal', weathering: 'subtle'
    });
    const matDarkIron = makeMat('mat_paladin_iron', 'secondary_trim', {
        color: pal.darkIron, roughness: 0.40, metalness: 0.52, hdrMetalness: 0.82, microKind: 'metal'
    });
    const matBrass = makeMat('mat_paladin_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, hdrClearcoat: 0.38
    });
    const matCloth = makeMat('mat_paladin_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matCape = makeMat('mat_paladin_cape', 'cloth_accent', {
        color: pal.cloth, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide
    });
    const matLeather = makeMat('mat_paladin_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matSkin = makeMat('mat_paladin_skin', 'organic_skin', {
        color: pal.skin, roughness: 0.44, metalness: 0.02
    });
    const matHair = makeMat('mat_paladin_hair', 'primary_surface', {
        color: pal.hair, roughness: 0.48, metalness: 0.04, aoBottom: 0.72
    });
    const matHorn = makeMat('mat_paladin_horn', 'stone_mineral', {
        color: pal.horn, roughness: 0.64, metalness: 0.04, microKind: 'horn_bone'
    });
    const matCore = makeMat('mat_paladin_core', 'emissive_core', {
        color: coreHex, roughness: 0.12, metalness: 0.14,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.35,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matSigilDecal = makeCanvasDecal('mat_paladin_sigil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = '#1E2028';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.05;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.40, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = coreHex;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.moveTo(cx, cy - w * 0.28);
        ctx.lineTo(cx + w * 0.18, cy + w * 0.16);
        ctx.lineTo(cx - w * 0.18, cy + w * 0.16);
        ctx.closePath();
        ctx.stroke();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        ctx.moveTo(cx - w * 0.24, cy - w * 0.06);
        ctx.lineTo(cx + w * 0.24, cy - w * 0.06);
        ctx.moveTo(cx, cy - w * 0.30);
        ctx.lineTo(cx, cy + w * 0.28);
        ctx.stroke();
    }, {
        size: 256, clipCircle: true, roughness: 0.36, metalness: 0.25,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.18,
        nightEmissive: coreHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.void_oathbreaker;
        const c = rHex(applied.accentColor, p.core);
        if (matByName.mat_paladin_armor) matByName.mat_paladin_armor.color.set(p.armor);
        if (matByName.mat_paladin_iron) matByName.mat_paladin_iron.color.set(p.darkIron);
        if (matByName.mat_paladin_brass) matByName.mat_paladin_brass.color.set(p.brass);
        if (matByName.mat_paladin_cloth) matByName.mat_paladin_cloth.color.set(p.cloth);
        if (matByName.mat_paladin_cape) matByName.mat_paladin_cape.color.set(p.cloth);
        if (matByName.mat_paladin_leather) matByName.mat_paladin_leather.color.set(p.leather);
        if (matByName.mat_paladin_skin) matByName.mat_paladin_skin.color.set(p.skin);
        if (matByName.mat_paladin_hair) matByName.mat_paladin_hair.color.set(p.hair);
        if (matByName.mat_paladin_horn) matByName.mat_paladin_horn.color.set(p.horn);
        if (matByName.mat_paladin_core) {
            matByName.mat_paladin_core.color.set(c);
            setDayEmissive(matByName.mat_paladin_core, c, 0.35);
            setNightEmissive(matByName.mat_paladin_core, c, 1.45);
        }
        if (matByName.mat_paladin_sigil) {
            setDayEmissive(matByName.mat_paladin_sigil, c, 0.18);
            setNightEmissive(matByName.mat_paladin_sigil, c, 0.85);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.072 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.22 * S);

    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, pelvisD, 0.044 * S, 2, 2.35, 1.0);
    const pelvisWrap = markNamedPart(makeMesh('pelvis_wrap', pelvisGeo, matDarkIron));
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const frontTabardGeo = makeCurvedPatch(0.14 * S * buildWidth, 0.25 * S, 0.016 * S, 2.2, 0.4, { oval: 0.22 });
    const frontTabard = markNamedPart(makeMesh('front_tabard', frontTabardGeo, matCloth));
    frontTabard.position.set(0, -0.07 * S, pelvisD * 0.5 + 0.014 * S);
    frontTabard.rotation.x = -0.10;
    trunk.hipsPivot.add(frontTabard);
    frontTabardGeo.dispose();

    const tabardTrimGeo = makeRoundedBox(0.13 * S * buildWidth, 0.026 * S, 0.022 * S, 0.006 * S, 2, 2.4);
    const tabardTrim = makeMesh('tabard_hem_trim', tabardTrimGeo, matBrass, false);
    tabardTrim.position.set(0, -0.18 * S, pelvisD * 0.5 + 0.024 * S);
    trunk.hipsPivot.add(tabardTrim);
    tabardTrimGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const tassetGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.14 * S, 0.18 * S, 0.018 * S, 3.2, 0.8, { oval: 0.45 }), 0.10);
        const tasset = makeMesh(`hip_tasset_${side}`, tassetGeo, matArmor);
        tasset.position.set(sgn * (pelvisW * 0.5 + 0.012 * S), -0.02 * S, 0.01 * S);
        tasset.rotation.set(0, sgn * Math.PI * 0.5, sgn * 0.16);
        trunk.hipsPivot.add(tasset);
        tassetGeo.dispose();

        const tassetRimGeo = makeRoundedBox(0.024 * S, 0.15 * S, 0.12 * S, 0.006 * S, 2, 2.4);
        const tassetRim = makeMesh(`hip_tasset_rim_${side}`, tassetRimGeo, matBrass, false);
        tassetRim.position.set(sgn * (pelvisW * 0.5 + 0.018 * S), -0.02 * S, 0.01 * S);
        tassetRim.rotation.z = sgn * 0.16;
        trunk.hipsPivot.add(tassetRim);
        tassetRimGeo.dispose();
    }

    const torsoMesh = markNamedPart(makeMesh('paladin_torso', torsoSpec.makeTorsoGeo(), matDarkIron));
    trunk.torsoPivot.add(torsoMesh);

    const surcoatGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.94, { clearance: 0.014 * S, thickness: 0.015 * S, hemFlare: 0.024 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('paladin_surcoat', surcoatGeo, matCloth)));
    surcoatGeo.dispose();

    const cuirassGeo = bakeConvexEdgeHighlight(makeConformedGarmentShell(torsoSpec, L.torsoH * 0.44, L.torsoH * 0.94, { isArmorPlate: true, clearance: 0.008 * S, thickness: 0.020 * S }), 0.12);
    const cuirassMesh = markNamedPart(makeMesh('paladin_cuirass', cuirassGeo, matArmor));
    cuirassMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirassMesh);
    cuirassGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.05 * S, 0.135 * S, { overOuterGarment: true, thickness: 0.018 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('paladin_war_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.004 * S);
    const buckleGeo = makeRoundedBox(0.072 * S, 0.062 * S, 0.026 * S, 0.010 * S, 2, 2.4);
    const buckleMesh = makeMesh('belt_skull_buckle', buckleGeo, matBrass, false);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();

    const buckleGemGeo = makeFaceted(makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, scaleX: 0.85, scaleY: 1.25, scaleZ: 0.7 }));
    const buckleGem = makeMesh('belt_buckle_gem', buckleGemGeo, matCore, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.014 * S);
    trunk.torsoPivot.add(buckleGem);
    buckleGemGeo.dispose();

    const coreAnchor = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0, 0.010 * S);
    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [coreAnchor[0], trunk.toUpperTorsoY(coreAnchor[1]), coreAnchor[2]], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 12, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    });

    const rCore = 0.036 * S;
    const bezelPts = [
        [0, -0.012 * S], [rCore * 1.48, -0.012 * S], [rCore * 1.56, 0.002 * S],
        [rCore * 1.38, 0.016 * S], [rCore * 0.92, 0.014 * S], [rCore * 0.84, 0.004 * S], [0, 0.004 * S]
    ];
    const bezelGeo = makeLatheProfile(bezelPts, 8);
    const bezelMesh = markNamedPart(makeMesh('chest_core_bezel', bezelGeo, matBrass));
    bezelMesh.rotation.x = Math.PI * 0.5;
    bezelMesh.position.set(coreAnchor[0], trunk.toUpperTorsoY(coreAnchor[1]), coreAnchor[2] - 0.006 * S);
    trunk.upperTorsoHost.add(bezelMesh);
    bezelGeo.dispose();

    const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rCore, { wSeg: 8, hSeg: 6, scaleX: 0.88, scaleY: 1.18, scaleZ: 0.75, seed: 11 })), 0.14);
    const coreCrystal = markNamedPart(makeMesh('corrupted_oath_core', coreCrystalGeo, matCore, false));
    coreCrystal.position.set(0, 0, 0.008 * S);
    corePivot.add(coreCrystal);
    coreCrystalGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const clawGeo = makeTaperedTube([
            [Math.cos(ang) * rCore * 1.35, Math.sin(ang) * rCore * 1.35, -0.004 * S],
            [Math.cos(ang) * rCore * 1.15, Math.sin(ang) * rCore * 1.15, 0.016 * S],
            [Math.cos(ang) * rCore * 0.72, Math.sin(ang) * rCore * 0.72, 0.024 * S]
        ], [0.008 * S, 0.007 * S, 0.003 * S], 6, 6);
        const claw = makeMesh(`core_claw_${i + 1}`, clawGeo, matDarkIron, false);
        claw.position.set(coreAnchor[0], trunk.toUpperTorsoY(coreAnchor[1]), coreAnchor[2]);
        trunk.upperTorsoHost.add(claw);
        clawGeo.dispose();
    }

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.88, 0.95, 0.006 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -1.15, 0.006 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.012 * S, strapWidth: 0.036 * S, strapThick: 0.012 * S, inBackMountSpace: false
    });
    const bandolierMesh = markNamedPart(makeMesh('asymmetric_oath_bandolier', bandolierGeo, matLeather));
    trunk.torsoPivot.add(bandolierMesh);
    bandolierGeo.dispose();

    const relicPos = torsoSpec.evalOuterSurfaceAt(0.10 * S, -1.25, 0.022 * S);
    const relicPouchGeo = makeRoundedBox(0.064 * S, 0.088 * S, 0.048 * S, 0.014 * S, 2, 2.3);
    const relicPouch = markNamedPart(makeMesh('hip_relic_censer_r', relicPouchGeo, matBrass));
    relicPouch.position.set(relicPos[0], relicPos[1] - 0.02 * S, relicPos[2]);
    relicPouch.rotation.set(0.08, -0.35, -0.12);
    trunk.torsoPivot.add(relicPouch);
    relicPouchGeo.dispose();

    const sealPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.76, -0.58, 0.010 * S);
    const waxSealGeo = new THREE.CylinderGeometry(0.018 * S, 0.020 * S, 0.010 * S, 8);
    const waxSeal = makeMesh('oath_wax_seal_r', waxSealGeo, matCore, false);
    waxSeal.rotation.set(Math.PI * 0.5, 0, -0.45);
    waxSeal.position.set(sealPos[0], trunk.toUpperTorsoY(sealPos[1]), sealPos[2]);
    trunk.upperTorsoHost.add(waxSeal);
    waxSealGeo.dispose();

    const backRelicZ = -(L.torsoD * 0.5 + 0.036 * S);
    const backRelicGeo = makeRoundedBox(0.18 * S * buildWidth, 0.18 * S, 0.046 * S, 0.016 * S, 2, 2.4);
    const backRelic = markNamedPart(makeMesh('back_reliquary_housing', backRelicGeo, matArmor));
    backRelic.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.74), backRelicZ);
    trunk.upperTorsoHost.add(backRelic);
    backRelicGeo.dispose();

    const sigilDiscGeo = new THREE.CylinderGeometry(0.062 * S, 0.068 * S, 0.018 * S, 12);
    const sigilDisc = makeMesh('back_reliquary_medallion', sigilDiscGeo, matBrass);
    sigilDisc.rotation.x = Math.PI * 0.5;
    sigilDisc.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.74), backRelicZ - 0.022 * S);
    trunk.upperTorsoHost.add(sigilDisc);
    sigilDiscGeo.dispose();

    mountSurfaceDecal('back_sigil_decal', sigilDisc, matSigilDecal, [0.105 * S, 0.105 * S], {
        face: '-y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: trunk.upperTorsoHost
    });

    for (const sgn of [-1, 1]) {
        const finGeo = makeTaperedTube([
            [sgn * 0.065 * S, trunk.toUpperTorsoY(L.torsoH * 0.80), backRelicZ - 0.006 * S],
            [sgn * 0.115 * S, trunk.toUpperTorsoY(L.torsoH * 0.98), backRelicZ - 0.032 * S],
            [sgn * 0.095 * S, trunk.toUpperTorsoY(L.torsoH * 1.14), backRelicZ - 0.020 * S]
        ], [0.018 * S, 0.014 * S, 0.005 * S], 8, 8);
        const finMesh = makeMesh(`back_iron_halo_fin_${sgn > 0 ? 'l' : 'r'}`, finGeo, matDarkIron);
        trunk.upperTorsoHost.add(finMesh);
        finGeo.dispose();
    }

    const neckGeo = new THREE.CylinderGeometry(0.058 * S, 0.066 * S, 0.115 * S, 12);
    const neckMesh = makeMesh('neck_column', neckGeo, matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);
    neckGeo.dispose();

    const gorgetPts = [
        [0, 0], [0.112 * S, 0], [0.118 * S, 0.020 * S],
        [0.094 * S, 0.052 * S], [0.076 * S, 0.058 * S], [0.070 * S, 0.036 * S], [0, 0.036 * S]
    ];
    const gorgetGeo = makeLatheProfile(gorgetPts, 14, [1.08, 1.0, 0.96]);
    const gorgetMesh = markNamedPart(makeMesh('paladin_gorget', gorgetGeo, matArmor));
    gorgetMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.022 * S), 0);
    trunk.upperTorsoHost.add(gorgetMesh);
    gorgetGeo.dispose();

    const headMesh = markNamedPart(makeMesh('paladin_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.064 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: coreHex, pupilShape: 'slit', highlightStyle: 'single',
            showLash: false, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22
        });
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: roleProfile.noseStyle, mouthStyle: roleProfile.mouthStyle
    });

    if (headgearStyle === 'bare_oathbreaker') {
        const hair = buildStylizedHairstyle(L.headH, 'knight_parted', matHair, { hasAhoge: false });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        const rCirclet = L.headRx * 1.06;
        const circletPts = [
            [rCirclet * 0.92, 0], [rCirclet * 1.02, 0], [rCirclet * 1.04, 0.034 * S], [rCirclet * 0.92, 0.034 * S], [rCirclet * 0.92, 0]
        ];
        const circletGeo = makeLatheProfile(circletPts, 16, [1.0, 1.0, 0.95]);
        const circletMesh = markNamedPart(makeMesh('oathbreaker_circlet', circletGeo, matBrass));
        circletMesh.position.set(0, L.headH * 0.68, 0);
        trunk.headPivot.add(circletMesh);
        circletGeo.dispose();

        const browGemPos = evalVinylHeadPoint(L.headH, 0, 44, 0.018 * S);
        const browGemGeo = makeFaceted(makeSmoothBlob(0.022 * S, { wSeg: 6, hSeg: 6, scaleX: 0.72, scaleY: 1.55, scaleZ: 0.65 }));
        const browGem = makeMesh('circlet_corrupted_shard', browGemGeo, matCore, false);
        browGem.position.set(browGemPos[0], L.headH * 0.46 + browGemPos[1], browGemPos[2]);
        trunk.headPivot.add(browGem);
        browGemGeo.dispose();
    } else if (headgearStyle === 'crowned_helm') {
        const hair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { underHelmet: true });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        const crownHelmCfg = { style: 'open_face', faceOpenHalfWDeg: 56, crownRidge: 0.018 * S, browOverhang: 0.014 * S };
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, crownHelmCfg), 0.12);
        const helmMesh = markNamedPart(makeMesh('crowned_paladin_helm', helmGeo, matArmor));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const rCrown = L.headRx * 1.14;
        for (let i = 0; i < 5; i++) {
            const azDeg = -72 + i * 36;
            const spireH = (i === 2 ? 0.115 : (i === 1 || i === 3 ? 0.088 : 0.068)) * S;
            const pt = evalVinylHeadPoint(L.headH, azDeg, 48, 0.022 * S);
            const spireGeo = makeTaperedTube([
                [0, 0, 0], [0, spireH * 0.55, 0.008 * S], [0, spireH, 0.004 * S]
            ], [0.018 * S, 0.013 * S, 0.004 * S], 6, 6);
            const spire = makeMesh(`iron_crown_spire_${i + 1}`, spireGeo, i === 2 ? matBrass : matDarkIron);
            spire.position.set(pt[0], L.headH * 0.46 + pt[1], pt[2]);
            spire.rotation.y = (azDeg * Math.PI) / 180;
            trunk.headPivot.add(spire);
            spireGeo.dispose();
        }

        const crownBandPts = [
            [rCrown * 0.94, 0], [rCrown * 1.03, 0], [rCrown * 1.05, 0.032 * S], [rCrown * 0.94, 0.032 * S], [rCrown * 0.94, 0]
        ];
        const crownBandGeo = makeLatheProfile(crownBandPts, 16, [1.0, 1.0, 0.96]);
        const crownBand = makeMesh('iron_crown_band', crownBandGeo, matBrass);
        crownBand.position.set(0, L.headH * 0.72, 0);
        trunk.headPivot.add(crownBand);
        crownBandGeo.dispose();
    } else {
        const hair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { underHelmet: true });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        const helmCfg = {
            style: 'combat_helm', faceOpenHalfWDeg: 52, chinGuard: true,
            crownRidge: 0.022 * S, browOverhang: 0.016 * S, napeFlare: 0.018 * S
        };
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.14);
        const helmMesh = markNamedPart(makeMesh('oathbreaker_helm', helmGeo, matArmor));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const visorPivotLocal = [0, L.headH * 0.56, 0.02 * S];
        const visorPivot = mountPivotAtLocal('visor_pivot', trunk.headPivot, visorPivotLocal, {
            role: 'visor_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-55, 0] }
        });

        const visorGeo = bakeConvexEdgeHighlight(makeHelmetVisor(L.headH, {
            ...helmCfg, visorStyle: 'tactical_armored',
            pivotOrigin: [visorPivotLocal[0], visorPivotLocal[1] - L.headH * 0.46, visorPivotLocal[2]]
        }), 0.12);
        const visorMesh = markNamedPart(makeMesh('paladin_armored_visor', visorGeo, matDarkIron));
        visorPivot.add(visorMesh);
        visorGeo.dispose();

        const slitGeo = makeRoundedBox(0.14 * S, 0.018 * S, 0.016 * S, 0.005 * S, 2, 2.4);
        const slitMesh = makeMesh('visor_corrupted_slit', slitGeo, matCore, false);
        slitMesh.position.set(0, -0.052 * S, L.headRz + 0.012 * S);
        visorPivot.add(slitMesh);
        slitGeo.dispose();

        const hornLBase = evalVinylHeadPoint(L.headH, 68, 44, 0.016 * S);
        const hornLGeo = makeTaperedTube([
            [0, 0, 0], [0.068 * S, 0.055 * S, 0.028 * S],
            [0.105 * S, 0.145 * S, 0.062 * S], [0.072 * S, 0.225 * S, 0.088 * S]
        ], [0.032 * S, 0.024 * S, 0.015 * S, 0.005 * S], 10, 8);
        const hornL = markNamedPart(makeMesh('corrupted_horn_l', hornLGeo, matHorn));
        hornL.position.set(hornLBase[0], L.headH * 0.46 + hornLBase[1], hornLBase[2]);
        trunk.headPivot.add(hornL);
        hornLGeo.dispose();

        const hornRBase = evalVinylHeadPoint(L.headH, -68, 44, 0.016 * S);
        const hornRGeo = makeTaperedTube([
            [0, 0, 0], [-0.064 * S, 0.048 * S, 0.026 * S], [-0.088 * S, 0.095 * S, 0.044 * S]
        ], [0.032 * S, 0.023 * S, 0.016 * S], 8, 8);
        const hornR = markNamedPart(makeMesh('broken_horn_r', hornRGeo, matHorn));
        hornR.position.set(hornRBase[0], L.headH * 0.46 + hornRBase[1], hornRBase[2]);
        trunk.headPivot.add(hornR);
        hornRGeo.dispose();

        const hornBandGeo = new THREE.CylinderGeometry(0.027 * S, 0.030 * S, 0.020 * S, 8);
        const hornBand = makeMesh('broken_horn_iron_band_r', hornBandGeo, matBrass, false);
        hornBand.position.set(hornRBase[0] - 0.034 * S, L.headH * 0.46 + hornRBase[1] + 0.026 * S, hornRBase[2] + 0.014 * S);
        hornBand.rotation.set(0.32, 0, 0.85);
        trunk.headPivot.add(hornBand);
        hornBandGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matDarkIron, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.062 * S, rJoint: 0.052 * S, rEnd: 0.045 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const rerebraceGeo = makeConformedLimbCuff(arm, { segment: 'upper', yStartFrac: 0.25, yEndFrac: 0.82, clearance: 0.013 * S, flareTop: 0.008 * S, flareBot: 0.006 * S });
        arm.upperAttachFrame.add(makeMesh(`rerebrace_${side}`, rerebraceGeo, matArmor));
        rerebraceGeo.dispose();

        const vambraceGeo = bakeConvexEdgeHighlight(makeConformedLimbCuff(arm, { segment: 'lower', yStartFrac: 0.14, yEndFrac: 0.88, clearance: 0.015 * S, flareTop: 0.012 * S, flareBot: 0.008 * S }), 0.10);
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`gauntlet_vambrace_${side}`, vambraceGeo, matArmor)));
        vambraceGeo.dispose();

        const couterGeo = makeCurvedPatch(0.072 * S, 0.076 * S, 0.016 * S, 3.8, 2.2, { oval: 0.65 });
        const couter = makeMesh(`elbow_couter_${side}`, couterGeo, matBrass, false);
        couter.position.set(sgn * 0.044 * S, -0.016 * S, -0.022 * S);
        couter.rotation.set(0.18, sgn * 1.15, 0);
        arm.lowerAttachFrame.add(couter);
        couterGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matDarkIron, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier === 1) {
            const copGeo = makeCurvedPatch(0.11 * S, 0.10 * S, 0.018 * S, 3.2, 2.0, { oval: 0.72 });
            const cop = makeMesh(`shoulder_cop_${side}`, copGeo, matArmor);
            cop.position.set(sgn * 0.032 * S, -0.015 * S, 0);
            cop.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.45);
            arm.upperAttachFrame.add(cop);
            copGeo.dispose();
        } else {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.015 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.038 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 45] } : { z: [-45, 10] }
            });

            const pW = 0.135 * S * (0.85 + pauldronsTier * 0.14);
            const pH = 0.145 * S * (0.88 + pauldronsTier * 0.10);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, pH, 0.024 * S, 2.8 / Math.max(0.05, pW), 1.5 / Math.max(0.05, pH), { oval: 0.68 }), 0.14);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matArmor));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.46);
            pMesh.position.set(sgn * (pW * 0.34), 0.026 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const pRimGeo = makeCurvedPatch(pW * 1.04, 0.030 * S, 0.028 * S, 2.8 / Math.max(0.05, pW), 0.8, { oval: 0.20 });
            const pRim = makeMesh(`pauldron_rim_${side}`, pRimGeo, matBrass, false);
            pRim.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.46);
            pRim.position.set(sgn * (pW * 0.52), -0.020 * S, 0);
            pPivot.add(pRim);
            pRimGeo.dispose();

            if (pauldronsTier >= 3) {
                const lowerLameGeo = makeCurvedPatch(pW * 0.86, pH * 0.62, 0.020 * S, 3.0 / Math.max(0.05, pW), 1.4 / Math.max(0.05, pH), { oval: 0.60 });
                const lowerLame = makeMesh(`pauldron_lame_${side}`, lowerLameGeo, matDarkIron);
                lowerLame.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.62);
                lowerLame.position.set(sgn * (pW * 0.50), -0.048 * S, 0);
                pPivot.add(lowerLame);
                lowerLameGeo.dispose();

                const ridgeGeo = makeTaperedTube([
                    [sgn * 0.02 * S, 0.045 * S, 0], [sgn * 0.095 * S, 0.095 * S, 0], [sgn * 0.135 * S, 0.135 * S, 0]
                ], [0.020 * S, 0.015 * S, 0.005 * S], 6, 6);
                const ridge = makeMesh(`pauldron_spike_${side}`, ridgeGeo, side === 'l' ? matCore : matBrass);
                pPivot.add(ridge);
                ridgeGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matDarkIron, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.072 * S, rJoint: 0.058 * S, rEnd: 0.050 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        const tightenedUpperSpec = { ...leg.jointSpecs.upper, limitsDeg: { x: [-22, 22], y: [-12, 12], z: [-14, 14] } };
        registerJoint(leg.upperBone, tightenedUpperSpec);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const cuisseGeo = makeConformedLimbCuff(leg, { segment: 'upper', yStartFrac: 0.22, yEndFrac: 0.86, clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.008 * S });
        leg.upperAttachFrame.add(makeMesh(`thigh_cuisse_${side}`, cuisseGeo, matArmor));
        cuisseGeo.dispose();

        const greaveGeo = bakeConvexEdgeHighlight(makeConformedLimbCuff(leg, { segment: 'lower', yStartFrac: 0.08, yEndFrac: 0.72, clearance: 0.015 * S, flareTop: 0.012 * S, flareBot: 0.006 * S }), 0.10);
        leg.lowerAttachFrame.add(markNamedPart(makeMesh(`shin_greave_${side}`, greaveGeo, matArmor)));
        greaveGeo.dispose();

        const poleynGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.088 * S, 0.092 * S, 0.020 * S, 3.6, 2.2, { oval: 0.64 }), 0.12);
        const poleyn = markNamedPart(makeMesh(`knee_poleyn_${side}`, poleynGeo, matBrass));
        poleyn.position.set(0, -0.015 * S, 0.064 * S);
        leg.lowerAttachFrame.add(poleyn);
        poleynGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matArmor, sole: matDarkIron, hardware: matBrass
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    if (pauldronsTier >= 2) {
        const capeRes = buildHumanoidCape(torsoSpec, trunk, matCape, {
            scale: S, style: 'full_cape', length: 0.66 * S, flareZ: -0.10 * S, claspMat: matBrass
        });
        if (capeRes && capeRes.mesh) {
            capeRes.mesh.receiveShadow = false;
        }
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.66), -L.torsoD * 0.56], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [pelvisW * 0.54, 0.02 * S, -0.03 * S], [0.35, Math.PI * 0.5, 0], {
        accepts: ['weapon_melee']
    });

    addAutoCollider(animGroup, { name: 'col_paladin_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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