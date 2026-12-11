// Asset: guard | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Role: Royal City Guard (paladin_knight vinyl_chibi humanoid with modular helm, articulated visor, pauldrons & cape)
// Rig: biped_humanoid (lite_11 / standard_15 unified skeleton) | Pivot: bottom-center

export const meta = {
    id: 'guard',
    name: 'Royal City Guard',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'guard', 'knight', 'paladin', 'medieval', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_blue', options: ['royal_blue', 'crimson_watch', 'iron_sentinel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.12, min: 0.94, max: 1.24, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'open_helm', options: ['open_helm', 'visored_helm', 'bare_head'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Captain', values: { colorway: 'royal_blue', accentColor: '', buildWidth: 1.12, pauldronsTier: 2, headgearStyle: 'open_helm', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Light Watchman', values: { colorway: 'royal_blue', accentColor: '', buildWidth: 0.94, pauldronsTier: 1, headgearStyle: 'bare_head', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Citadel Warden', values: { colorway: 'crimson_watch', accentColor: '', buildWidth: 1.24, pauldronsTier: 3, headgearStyle: 'visored_helm', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Sentinel', values: { colorway: 'iron_sentinel', accentColor: '#FF9E2C', buildWidth: 1.12, pauldronsTier: 2, headgearStyle: 'visored_helm', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Ceremonial Guard', values: { colorway: 'crimson_watch', accentColor: '#D4A24C', buildWidth: 1.06, pauldronsTier: 3, headgearStyle: 'open_helm', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['guard_halberd', 'royal_kite_shield', 'castle_guard_post', 'city_watch_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, makeVinylHead, makeHelmetShell, makeHelmetVisor,
        mountPivotAtLocal, makeOffsetGroup, makeCanvasDecal, mountSurfaceDecal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        buildHumanoidCape, snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_blue', 'crimson_watch', 'iron_sentinel'], 'royal_blue');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.94, 1.24, 1.12);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['open_helm', 'visored_helm', 'bare_head'], 'open_helm');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        royal_blue: {
            steel: '#B4C0CC',
            surcoat: '#2F5FA8',
            cape: '#254C8A',
            leather: '#5A3A22',
            brass: '#D4A24C',
            skin: '#F4C6A8',
            hair: '#3B2820',
            sole: '#2E323A',
            plume: '#C93B4B',
            core: '#00E5FF'
        },
        crimson_watch: {
            steel: '#BEC7D1',
            surcoat: '#A9323E',
            cape: '#872430',
            leather: '#4B3220',
            brass: '#E2B454',
            skin: '#F2C1A0',
            hair: '#2A2D36',
            sole: '#2A2C33',
            plume: '#F2C94C',
            core: '#FF9E2C'
        },
        iron_sentinel: {
            steel: '#5A6370',
            surcoat: '#2E3747',
            cape: '#242B38',
            leather: '#3B2C22',
            brass: '#C99A49',
            skin: '#E8BCA0',
            hair: '#262A34',
            sole: '#22262E',
            plume: '#D97B29',
            core: '#FF9E2C'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.royal_blue;
    const coreHex = resolveHex(accentColor, pal.core);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.45 * S,
        torsoW: 0.345 * S * buildWidth,
        torsoD: 0.245 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.46 * S,
        shoulderLocalY: 0.38 * S,
        shoulderHalfW: 0.198 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.098 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.046 * S,
        pauldronsTier,
        hasHelm: headgearStyle !== 'bare_head',
        hasVisor: headgearStyle === 'visored_helm'
    });

    const matSkin = makeMat('mat_guard_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_guard_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.50, metalness: 0.0 });
    const matSteel = makeMat('mat_guard_steel', 'primary_surface', {
        color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.25
    });
    const matSurcoat = makeMat('mat_guard_surcoat', 'cloth_accent', {
        color: pal.surcoat, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matCape = makeMat('mat_guard_cape', 'cloth_accent', {
        color: pal.cape, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide
    });
    const matLeather = makeMat('mat_guard_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matBrass = makeMat('mat_guard_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, hdrClearcoat: 0.35
    });
    const matHair = makeMat('mat_guard_hair', 'secondary_trim', {
        color: pal.hair, roughness: 0.48, metalness: 0.04, aoBottom: 0.72
    });
    const matSole = makeMat('mat_guard_sole', 'stone_mineral', {
        color: pal.sole, roughness: 0.88, metalness: 0.02
    });
    const matPlume = makeMat('mat_guard_plume', 'cloth_accent', {
        color: pal.plume, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matCore = makeMat('mat_guard_core', 'emissive_core', {
        color: coreHex, roughness: 0.12, metalness: 0.12,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.25,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matEmblemDecal = makeCanvasDecal('mat_guard_emblem_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.46;
        ctx.fillStyle = pal.surcoat;
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.06;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.88, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = pal.brass;
        ctx.beginPath();
        ctx.moveTo(cx, cy - rad * 0.54);
        ctx.lineTo(cx + rad * 0.38, cy - rad * 0.22);
        ctx.lineTo(cx + rad * 0.30, cy + rad * 0.28);
        ctx.lineTo(cx, cy + rad * 0.54);
        ctx.lineTo(cx - rad * 0.30, cy + rad * 0.28);
        ctx.lineTo(cx - rad * 0.38, cy - rad * 0.22);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = pal.steel;
        ctx.beginPath();
        ctx.moveTo(cx, cy - rad * 0.34);
        ctx.lineTo(cx + rad * 0.18, cy + rad * 0.06);
        ctx.lineTo(cx, cy + rad * 0.34);
        ctx.lineTo(cx - rad * 0.18, cy + rad * 0.06);
        ctx.closePath();
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.34, metalness: 0.22 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_blue;
        const c = rHex(applied.accentColor, p.core);
        if (matByName.mat_guard_steel) matByName.mat_guard_steel.color.set(p.steel);
        if (matByName.mat_guard_surcoat) matByName.mat_guard_surcoat.color.set(p.surcoat);
        if (matByName.mat_guard_cape) matByName.mat_guard_cape.color.set(p.cape);
        if (matByName.mat_guard_leather) matByName.mat_guard_leather.color.set(p.leather);
        if (matByName.mat_guard_brass) matByName.mat_guard_brass.color.set(p.brass);
        if (matByName.mat_guard_hair) matByName.mat_guard_hair.color.set(p.hair);
        if (matByName.mat_guard_plume) matByName.mat_guard_plume.color.set(p.plume);
        if (matByName.mat_guard_core) {
            matByName.mat_guard_core.color.set(c);
            setDayEmissive(matByName.mat_guard_core, c, 0.25);
            setNightEmissive(matByName.mat_guard_core, c, 1.45);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH,
        buildWidth,
        chestRx: L.torsoW * 0.5,
        chestRz: L.torsoD * 0.5
    });

    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.072 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.21 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, pelvisD, 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('guard_torso', torsoSpec.makeTorsoGeo(), matLeather));
    trunk.torsoPivot.add(torsoMesh);

    const surcoatGeo = makeConformedGarmentShell(torsoSpec, 0.015 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S,
        thickness: 0.016 * S,
        hemFlare: 0.022 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('guard_surcoat', surcoatGeo, matSurcoat)));
    surcoatGeo.dispose();

    const cuirassGeo = bakeConvexEdgeHighlight(makeConformedGarmentShell(torsoSpec, L.torsoH * 0.44, L.torsoH * 0.94, {
        isArmorPlate: true,
        clearance: 0.010 * S,
        thickness: 0.020 * S
    }), 0.12);
    const cuirassMesh = markNamedPart(makeMesh('guard_cuirass', cuirassGeo, matSteel));
    cuirassMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirassMesh);
    cuirassGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.065 * S, 0.145 * S, {
        overOuterGarment: true,
        thickness: 0.016 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('guard_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.105 * S, 0, 0.004 * S);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.056 * S, 0.024 * S, 0.008 * S, 2, 2.5), 0.14);
    const buckleMesh = makeMesh('guard_belt_buckle', buckleGeo, matBrass);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();

    const bucklePinGeo = makeRoundedBox(0.032 * S, 0.028 * S, 0.014 * S, 0.005 * S, 2, 2.4);
    const bucklePin = makeMesh('guard_belt_buckle_pin', bucklePinGeo, matSteel);
    bucklePin.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.011 * S);
    trunk.torsoPivot.add(bucklePin);
    bucklePinGeo.dispose();

    const emblemY = L.torsoH * 0.72;
    const emblemPos = torsoSpec.evalOuterSurfaceAt(emblemY, 0, 0.006 * S);
    const rEmblem = 0.048 * S;
    const emblemPlateGeo = makeLatheProfile([
        [0, -0.010 * S],
        [rEmblem * 0.94, -0.010 * S],
        [rEmblem, -0.003 * S],
        [rEmblem * 0.96, 0.008 * S],
        [rEmblem * 0.84, 0.012 * S],
        [0, 0.012 * S]
    ], 20);
    const emblemPlate = makeMesh('chest_emblem_plate', emblemPlateGeo, matBrass);
    emblemPlate.rotation.x = Math.PI * 0.5;
    emblemPlate.position.set(emblemPos[0], trunk.toUpperTorsoY(emblemPos[1]), emblemPos[2]);
    trunk.upperTorsoHost.add(emblemPlate);
    emblemPlateGeo.dispose();

    mountSurfaceDecal('chest_emblem_decal', emblemPlate, matEmblemDecal, [rEmblem * 1.56, rEmblem * 1.56], {
        face: '+y',
        shape: 'circle',
        surfaceOffset: 0.0045
    });

    const corePos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.87, 0, 0.006 * S);
    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [
        corePos[0],
        trunk.toUpperTorsoY(corePos[1]),
        corePos[2]
    ], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-15, 15] }
    });
    const rCore = 0.016 * S;
    const coreGeo = new THREE.OctahedronGeometry(rCore, 1);
    const coreMesh = markNamedPart(makeMesh('chest_crystal_core', coreGeo, matCore, false));
    coreMesh.scale.set(1.0, 1.25, 0.65);
    corePivot.add(coreMesh);
    coreGeo.dispose();

    const bandStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 0.68, 0.008 * S);
    const bandEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -0.78, 0.008 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, bandStart, bandEnd, {
        mode: 'cross_chest',
        clearance: 0.022 * S,
        strapWidth: 0.036 * S,
        strapThick: 0.012 * S,
        inBackMountSpace: false
    });
    const bandolierMesh = markNamedPart(makeMesh('guard_bandolier', bandolierGeo, matLeather));
    trunk.torsoPivot.add(bandolierMesh);
    bandolierGeo.dispose();

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.095 * S, -1.25, 0.016 * S);
    const pouchGeo = makeRoundedBox(0.056 * S, 0.072 * S, 0.076 * S, 0.012 * S, 2, 2.3);
    const pouchMesh = markNamedPart(makeMesh('hip_pouch_r', pouchGeo, matLeather));
    pouchMesh.position.set(pouchPos[0] - 0.014 * S, pouchPos[1], pouchPos[2]);
    pouchMesh.rotation.z = 0.08;
    trunk.torsoPivot.add(pouchMesh);
    pouchGeo.dispose();

    const pouchFlapGeo = makeRoundedBox(0.062 * S, 0.026 * S, 0.082 * S, 0.008 * S, 2, 2.4);
    const pouchFlap = makeMesh('hip_pouch_flap_r', pouchFlapGeo, matLeather);
    pouchFlap.position.set(pouchPos[0] - 0.016 * S, pouchPos[1] + 0.026 * S, pouchPos[2]);
    pouchFlap.rotation.z = 0.08;
    trunk.torsoPivot.add(pouchFlap);
    pouchFlapGeo.dispose();

    const pouchClaspGeo = makeRoundedBox(0.016 * S, 0.018 * S, 0.018 * S, 0.004 * S, 2, 2.4);
    const pouchClasp = makeMesh('hip_pouch_clasp_r', pouchClaspGeo, matBrass);
    pouchClasp.position.set(pouchPos[0] - 0.044 * S, pouchPos[1] + 0.012 * S, pouchPos[2]);
    trunk.torsoPivot.add(pouchClasp);
    pouchClaspGeo.dispose();

    const backCrestPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.68, Math.PI, 0.006 * S);
    const backPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.13 * S, 0.024 * S, 0.008 * S, 2, 2.5, 0.88), 0.12);
    const backPlate = makeMesh('back_plate_crest', backPlateGeo, matBrass);
    backPlate.position.set(0, trunk.toUpperTorsoY(backCrestPos[1]), backCrestPos[2] - 0.004 * S);
    trunk.upperTorsoHost.add(backPlate);
    backPlateGeo.dispose();

    const rRivet = 0.010 * S;
    for (const sgn of [-1, 1]) {
        const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
        const rivet = makeMesh(`back_rivet_${sgn > 0 ? 'l' : 'r'}`, rivetGeo, matSteel);
        rivet.position.set(sgn * 0.038 * S, trunk.toUpperTorsoY(backCrestPos[1] + 0.036 * S), backCrestPos[2] - 0.015 * S);
        trunk.upperTorsoHost.add(rivet);
        rivetGeo.dispose();
    }

    const backBeltPos = torsoSpec.evalOuterSurfaceAt(0.105 * S, Math.PI, 0.006 * S);
    const backHookGeo = makeRoundedBox(0.052 * S, 0.042 * S, 0.028 * S, 0.008 * S, 2, 2.4);
    const backHook = makeMesh('back_lantern_hook', backHookGeo, matBrass);
    backHook.position.set(0, backBeltPos[1], backBeltPos[2] - 0.008 * S);
    trunk.torsoPivot.add(backHook);
    backHookGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const tassetGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.105 * S, 0.115 * S, 0.018 * S, 3.2 / Math.max(0.05, 0.105 * S), 0.8 / Math.max(0.05, 0.115 * S), { oval: 0.35 }), 0.10);
        const tasset = makeMesh(`tasset_front_${side}`, tassetGeo, matSteel);
        tasset.position.set(sgn * (L.hipSpreadX * 0.88), -0.02 * S, pelvisD * 0.5 + 0.016 * S);
        tasset.rotation.set(-0.14, sgn * 0.28, 0);
        trunk.hipsPivot.add(tasset);
        tassetGeo.dispose();
    }
    const rearTassetGeo = makeRoundedBox(pelvisW * 0.62, 0.11 * S, 0.020 * S, 0.007 * S, 2, 2.4, 1.12);
    const rearTasset = makeMesh('tasset_rear', rearTassetGeo, matSurcoat);
    rearTasset.position.set(0, -0.025 * S, -(pelvisD * 0.5 + 0.016 * S));
    rearTasset.rotation.x = 0.16;
    trunk.hipsPivot.add(rearTasset);
    rearTassetGeo.dispose();

    const rNeck = 0.058 * S;
    const neckGeo = new THREE.CylinderGeometry(rNeck * 0.95, rNeck * 1.06, 0.115 * S, 12);
    const neckMesh = makeMesh('neck_column', neckGeo, matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);
    neckGeo.dispose();

    const gorgetGeo = makeLatheProfile([
        [0, 0],
        [rNeck * 1.48, 0],
        [rNeck * 1.56, 0.016 * S],
        [rNeck * 1.28, 0.036 * S],
        [rNeck * 1.16, 0.044 * S],
        [0, 0.044 * S]
    ], 18);
    const gorgetMesh = markNamedPart(makeMesh('chest_gorget_collar', gorgetGeo, matSteel));
    gorgetMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.016 * S), 0);
    trunk.upperTorsoHost.add(gorgetMesh);
    gorgetGeo.dispose();

    const headMesh = markNamedPart(makeMesh('guard_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.062 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye,
            irisColor: colorway === 'crimson_watch' ? '#B84B2A' : '#2C6BB8',
            pupilShape: roleProfile.pupilShape,
            highlightStyle: roleProfile.highlightStyle,
            showLash: false,
            showEyelid: true,
            eyelidColor: pal.skin,
            skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot,
            azimuthDeg: sgn * 22,
            elevationDeg: -4,
            normalOffset: -rEye * 0.22
        });

        const blushGeo = new THREE.SphereGeometry(0.032 * L.headH, 10, 8);
        const blushMesh = makeMesh(`blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        blushMesh.scale.set(1.3, 0.72, 0.42);
        snapToSurface(blushMesh, headMesh, {
            parent: trunk.headPivot,
            azimuthDeg: sgn * 30,
            elevationDeg: -14,
            normalOffset: -0.004 * S
        });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH,
        noseStyle: 'chiseled_bridge',
        mouthStyle: 'stoic_line'
    });

    if (headgearStyle === 'bare_head') {
        const hair = buildStylizedHairstyle(L.headH, 'knight_parted', matHair, { hasAhoge: false });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);
    } else if (headgearStyle === 'open_helm') {
        const hair = buildStylizedHairstyle(L.headH, 'knight_parted', matHair, { underHelmet: true, hasAhoge: false });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        const helmCfg = {
            style: 'open_face',
            faceOpenHalfWDeg: 56,
            faceTopElevDeg: 24,
            faceBotElevDeg: -38,
            cheekDropDeg: 24,
            napeDropDeg: 32,
            browPeak: 0.014 * S,
            crownRidge: 0.020 * S,
            napeFlare: 0.018 * S
        };
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.14);
        const helmMesh = markNamedPart(makeMesh('guard_helmet', helmGeo, matSteel));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const crestPts = [
            [0, L.headH * 0.96, 0.06 * S],
            [0, L.headH * 1.03, -0.02 * S],
            [0, L.headH * 0.98, -0.14 * S],
            [0, L.headH * 0.80, -0.22 * S]
        ];
        const crestGeo = makeTaperedTube(crestPts, [0.012 * S, 0.016 * S, 0.015 * S, 0.010 * S], 14, 8, {
            profile: 'd_trim',
            normalHint: [0, 1, 0]
        });
        const crestMesh = makeMesh('helmet_crest_ridge', crestGeo, matBrass);
        trunk.headPivot.add(crestMesh);
        crestGeo.dispose();

        const plumePts = [
            [0, L.headH * 1.01, -0.02 * S],
            [0, L.headH * 1.11, -0.08 * S],
            [0, L.headH * 1.06, -0.18 * S],
            [0, L.headH * 0.91, -0.25 * S]
        ];
        const plumeGeo = makeTaperedTube(plumePts, [0.014 * S, 0.028 * S, 0.024 * S, 0.008 * S], 14, 8, {
            profile: 'ribbon',
            aspect: 1.45,
            normalHint: [0, 1, 0]
        });
        const plumeMesh = markNamedPart(makeMesh('helmet_plume', plumeGeo, matPlume));
        trunk.headPivot.add(plumeMesh);
        plumeGeo.dispose();
    } else {
        const hair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { underHelmet: true, hasAhoge: false });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        const helmCfg = {
            style: 'combat_helm',
            faceOpenHalfWDeg: 54,
            faceTopElevDeg: 24,
            faceBotElevDeg: -36,
            chinGuard: true,
            crownRidge: 0.022 * S,
            napeFlare: 0.018 * S
        };
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.14);
        const helmMesh = markNamedPart(makeMesh('guard_helmet', helmGeo, matSteel));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const visorPivotOffset = [0, 0.04 * L.headH, 0.02 * L.headH];
        const visorPivot = mountPivotAtLocal('visor_pivot', trunk.headPivot, [
            visorPivotOffset[0],
            L.headH * 0.46 + visorPivotOffset[1],
            visorPivotOffset[2]
        ], {
            role: 'visor_hinge',
            order: 'XYZ',
            axes: ['x'],
            limitsDeg: { x: [-55, 5] }
        });
        const visorOffset = makeOffsetGroup(visorPivot, 'visor_offset', { rot: [0, 0, 0] });
        const visorGeo = bakeConvexEdgeHighlight(makeHelmetVisor(L.headH, {
            ...helmCfg,
            visorStyle: 'tactical_armored',
            pivotOrigin: visorPivotOffset
        }), 0.12);
        const visorMesh = markNamedPart(makeMesh('guard_visor', visorGeo, matBrass));
        visorOffset.add(visorMesh);
        visorGeo.dispose();

        const plumePts = [
            [0, L.headH * 1.02, -0.02 * S],
            [0, L.headH * 1.13, -0.09 * S],
            [0, L.headH * 1.06, -0.20 * S],
            [0, L.headH * 0.88, -0.26 * S]
        ];
        const plumeGeo = makeTaperedTube(plumePts, [0.015 * S, 0.030 * S, 0.025 * S, 0.008 * S], 14, 8, {
            profile: 'ribbon',
            aspect: 1.5,
            normalHint: [0, 1, 0]
        });
        const plumeMesh = markNamedPart(makeMesh('helmet_plume', plumeGeo, matPlume));
        trunk.headPivot.add(plumeMesh);
        plumeGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matSurcoat, {
            upperLen: L.upperArmLen,
            lowerLen: L.lowerArmLen,
            rTop: 0.060 * S,
            rJoint: 0.050 * S,
            rEnd: 0.044 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22,
            lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`,
            lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const sleeveCuffGeo = makeConformedLimbCuff(arm, {
            segment: 'upper',
            yStartFrac: 0.25,
            yEndFrac: 0.88,
            clearance: 0.012 * S,
            flareTop: 0.008 * S,
            flareBot: 0.006 * S
        });
        arm.upperAttachFrame.add(makeMesh(`sleeve_cuff_${side}`, sleeveCuffGeo, matSteel));
        sleeveCuffGeo.dispose();

        const bracerGeo = bakeConvexEdgeHighlight(makeConformedLimbCuff(arm, {
            segment: 'lower',
            yStartFrac: 0.14,
            yEndFrac: 0.90,
            clearance: 0.014 * S,
            flareTop: 0.012 * S,
            flareBot: 0.006 * S
        }), 0.12);
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`gauntlet_${side}`, bracerGeo, matSteel)));
        bracerGeo.dispose();

        const bracerTrimGeo = makeConformedLimbCuff(arm, {
            segment: 'lower',
            yStartFrac: 0.12,
            yEndFrac: 0.28,
            clearance: 0.021 * S,
            flareTop: 0.008 * S,
            flareBot: 0.004 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`gauntlet_trim_${side}`, bracerTrimGeo, matBrass));
        bracerTrimGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matLeather, {
            lowerArmLen: L.lowerArmLen,
            endRestRot: arm.endRestRot,
            scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.015 * S),
                trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S),
                0
            ], {
                role: 'pauldron_hinge',
                order: 'XYZ',
                axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 45] } : { z: [-45, 10] }
            });
            const pW = 0.125 * S * (0.86 + pauldronsTier * 0.12);
            const pH = 0.140 * S * (0.88 + pauldronsTier * 0.08);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, pH, 0.022 * S, 2.8 / Math.max(0.05, pW), 1.4 / Math.max(0.05, pH), { oval: 0.70 }), 0.14);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matSteel));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.44);
            pMesh.position.set(sgn * (pW * 0.34), 0.024 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const pRimGeo = makeRoundedBox(pW * 0.92, 0.018 * S, pH * 0.92, 0.006 * S, 2, 2.4);
            const pRim = makeMesh(`pauldron_rim_${side}`, pRimGeo, matBrass);
            pRim.position.set(sgn * (pW * 0.36), -0.006 * S, 0);
            pRim.rotation.z = -sgn * 0.44;
            pPivot.add(pRim);
            pRimGeo.dispose();

            if (pauldronsTier >= 3) {
                const pFinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.068 * S, 0.115 * S, 0.007 * S, 2, 2.5, 0.72), 0.14);
                const pFin = makeMesh(`pauldron_crest_${side}`, pFinGeo, matBrass);
                pFin.position.set(sgn * (pW * 0.16), 0.056 * S, 0);
                pFin.rotation.z = sgn * 0.22;
                pPivot.add(pFin);
                pFinGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLeather, {
            upperLen: L.upperLegLen,
            lowerLen: L.lowerLegLen,
            rTop: 0.070 * S,
            rJoint: 0.058 * S,
            rEnd: 0.050 * S,
            origin: [sgn * L.hipSpreadX, 0, 0],
            isLeg: true,
            profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`,
            lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        const tightenedLegUpper = {
            ...leg.jointSpecs.upper,
            limitsDeg: { x: [-26, 26], y: [-12, 12], z: [-16, 16] }
        };
        registerJoint(leg.upperBone, tightenedLegUpper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneeGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.088 * S, 0.084 * S, 0.020 * S, 3.6 / Math.max(0.04, 0.088 * S), 2.4 / Math.max(0.04, 0.084 * S), { oval: 0.65 }), 0.12);
        const kneeMesh = makeMesh(`knee_guard_${side}`, kneeGeo, matSteel);
        kneeMesh.position.set(0, -0.015 * S, 0.058 * S);
        leg.lowerAttachFrame.add(kneeMesh);
        kneeGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matSteel,
            sole: matSole,
            hardware: matBrass
        }, {
            leg,
            soleH: L.soleH,
            hasToeCap: true,
            hasBuckle: true,
            scale: S
        });
    }

    if (pauldronsTier >= 2 && roleProfile.recommendCape !== false) {
        buildHumanoidCape(torsoSpec, trunk, matCape, {
            scale: S,
            style: 'full_cape',
            length: (pauldronsTier >= 3 ? 0.72 : 0.58) * S,
            flareZ: -0.11 * S,
            claspMat: matBrass
        });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [pelvisW * 0.52, 0.02 * S, 0.02 * S], [0.25, 0, 0.18], {
        accepts: ['weapon_melee']
    });

    addAutoCollider(animGroup, { name: 'col_guard_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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