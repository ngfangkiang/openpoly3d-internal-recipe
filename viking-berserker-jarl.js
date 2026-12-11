// Asset: viking_berserker_jarl | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Archetype: #1 humanoid_character | Rig: biped_humanoid (hybrid_skinned)
// Viking Berserker Jarl with Wolf-Pelt Mantle, braided beard, Nordic rune medallion, and 3 headgear silhouettes.

export const meta = {
    id: 'viking_berserker_jarl',
    name: 'Viking Berserker Jarl',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.54, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'viking', 'berserker', 'jarl', 'nordic', 'warrior', 'veteran', 'vinyl_chibi'],
    region: ['nordic'],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'frost_wolf', options: ['frost_wolf', 'blood_raven', 'ashen_draugr'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.16, min: 0.98, max: 1.28, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'horned_helm', options: ['horned_helm', 'wolf_hood', 'bare_braid'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Frost-Wolf Jarl',
            values: { colorway: 'frost_wolf', accentColor: '', buildWidth: 1.16, pauldronsTier: 2, headgearStyle: 'horned_helm', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Raider Skirmisher',
            values: { colorway: 'frost_wolf', accentColor: '', buildWidth: 0.98, pauldronsTier: 1, headgearStyle: 'bare_braid', nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'High Jarl Alpha',
            values: { colorway: 'blood_raven', accentColor: '', buildWidth: 1.28, pauldronsTier: 3, headgearStyle: 'wolf_hood', nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Runebound Draugr',
            values: { colorway: 'ashen_draugr', accentColor: '#00E5FF', buildWidth: 1.16, pauldronsTier: 3, headgearStyle: 'horned_helm', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Wolf-Pelt Berserker',
            values: { colorway: 'blood_raven', accentColor: '#FF9E2C', buildWidth: 1.10, pauldronsTier: 2, headgearStyle: 'wolf_hood', nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['nordic_bearded_battleaxe', 'viking_rune_round_shield', 'wolf_pelt_war_banner', 'nordic_mead_longhall'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
        bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint,
        makeHelmetShell, makeHoodShell, buildStylizedHairstyle, buildStylizedEye, buildHumanoidFacialFeatures,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        makeTorsoConformedStrap, makeSkinnedLimb, makeSkinnedTube, makeBonePivot, mountPivotAtLocal,
        makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot, buildHumanoidCape,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['frost_wolf', 'blood_raven', 'ashen_draugr'], 'frost_wolf');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.98, 1.28, 1.16);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['horned_helm', 'wolf_hood', 'bare_braid'], 'horned_helm');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        frost_wolf: {
            tunic: '#2B3E52', leather: '#5A3A22', pelt: '#6B727D', bone: '#DDD6C7',
            iron: '#3E4652', brass: '#D4A24C', skin: '#F0C0A0', hair: '#8A4B2A', rune: '#00E5FF'
        },
        blood_raven: {
            tunic: '#7D2832', leather: '#472B1B', pelt: '#4A464C', bone: '#E2D8C4',
            iron: '#343A44', brass: '#DFAA46', skin: '#EDC0A2', hair: '#3B2820', rune: '#FF9E2C'
        },
        ashen_draugr: {
            tunic: '#262E3D', leather: '#2E2B33', pelt: '#8A94A3', bone: '#CBD4DF',
            iron: '#4C5666', brass: '#A89B7A', skin: '#C8CFD8', hair: '#6A7485', rune: '#00E5FF'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.frost_wolf;
    const runeHex = resolveHex(accentColor, pal.rune);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.45 * S,
        torsoW: 0.35 * S * buildWidth,
        torsoD: 0.25 * S,
        hipY: 0.67 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.46 * S,
        shoulderLocalY: 0.38 * S,
        shoulderHalfW: 0.20 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.098 * S * buildWidth,
        upperLegLen: 0.315 * S,
        lowerLegLen: 0.315 * S,
        soleH: 0.046 * S,
        rEye: 0.062 * 0.42 * S
    });

    const matSkin = makeMat('mat_jarl_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matTunic = makeMat('mat_jarl_tunic', 'cloth_accent', { color: pal.tunic, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_jarl_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matWolfPelt = makeMat('mat_wolf_pelt', 'primary_surface', { color: pal.pelt, roughness: 0.90, metalness: 0.01, microKind: 'cloth_fold', aoBottom: 0.70 });
    const matBone = makeMat('mat_wolf_bone', 'stone_mineral', { color: pal.bone, roughness: 0.80, metalness: 0.02, microKind: 'horn_bone' });
    const matIron = makeMat('mat_jarl_iron', 'metal_hardware', { color: pal.iron, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, hdrClearcoat: 0.20 });
    const matBrass = makeMat('mat_jarl_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, hdrClearcoat: 0.35 });
    const matHair = makeMat('mat_jarl_hair', 'primary_surface', { color: pal.hair, roughness: 0.48, metalness: 0.04, aoBottom: 0.72 });
    const matRune = makeMat('mat_rune_core', 'emissive_core', {
        color: runeHex, roughness: 0.12, metalness: 0.12,
        emissive: runeHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: runeHex, dayEmissiveIntensity: 0.22,
        nightEmissive: runeHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matRuneDecal = makeCanvasDecal('mat_jarl_rune_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.44;
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#2B241E';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.048;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = runeHex;
        ctx.lineWidth = w * 0.032;
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            const x1 = cx + Math.cos(a) * rad * 0.22;
            const y1 = cy + Math.sin(a) * rad * 0.22;
            const x2 = cx + Math.cos(a) * rad * 0.72;
            const y2 = cy + Math.sin(a) * rad * 0.72;
            ctx.beginPath();
            ctx.moveTo(x1, y1);
            ctx.lineTo(x2, y2);
            ctx.stroke();
            const px = -Math.sin(a) * rad * 0.11;
            const py = Math.cos(a) * rad * 0.11;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * rad * 0.56 - px, cy + Math.sin(a) * rad * 0.56 - py);
            ctx.lineTo(cx + Math.cos(a) * rad * 0.56 + px, cy + Math.sin(a) * rad * 0.56 + py);
            ctx.stroke();
        }
        ctx.fillStyle = runeHex;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.18, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 512, clipCircle: true, roughness: 0.36, metalness: 0.30,
        dayEmissive: runeHex, dayEmissiveIntensity: 0.18,
        nightEmissive: runeHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.frost_wolf;
        const r = rHex(applied.accentColor, p.rune);
        if (matByName.mat_jarl_skin) matByName.mat_jarl_skin.color.set(p.skin);
        if (matByName.mat_jarl_tunic) matByName.mat_jarl_tunic.color.set(p.tunic);
        if (matByName.mat_jarl_leather) matByName.mat_jarl_leather.color.set(p.leather);
        if (matByName.mat_wolf_pelt) matByName.mat_wolf_pelt.color.set(p.pelt);
        if (matByName.mat_wolf_bone) matByName.mat_wolf_bone.color.set(p.bone);
        if (matByName.mat_jarl_iron) matByName.mat_jarl_iron.color.set(p.iron);
        if (matByName.mat_jarl_brass) matByName.mat_jarl_brass.color.set(p.brass);
        if (matByName.mat_jarl_hair) matByName.mat_jarl_hair.color.set(p.hair);
        if (matByName.mat_rune_core) {
            matByName.mat_rune_core.color.set(r);
            setDayEmissive(matByName.mat_rune_core, r, 0.22);
            setNightEmissive(matByName.mat_rune_core, r, 1.45);
        }
        if (matByName.mat_jarl_rune_decal) {
            setDayEmissive(matByName.mat_jarl_rune_decal, r, 0.18);
            setNightEmissive(matByName.mat_jarl_rune_decal, r, 1.15);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.072 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.21 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, pelvisD, 0.044 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    for (const dir of [1, -1]) {
        const tassetGeo = makeRoundedBox(pelvisW * 0.42, 0.14 * S, 0.024 * S, 0.008 * S, 2, 2.4, 0.86);
        const tasset = makeMesh(dir > 0 ? 'war_tasset_front' : 'war_tasset_back', tassetGeo, matLeather);
        tasset.position.set(0, -0.025 * S, dir * (pelvisD * 0.5 + 0.014 * S));
        tasset.rotation.x = dir * -0.14;
        trunk.hipsPivot.add(tasset);
        tassetGeo.dispose();
        const studGeo = makeRoundedBox(pelvisW * 0.36, 0.022 * S, 0.012 * S, 0.005 * S, 2, 2.4);
        const stud = makeMesh(dir > 0 ? 'war_tasset_trim_front' : 'war_tasset_trim_back', studGeo, matBrass);
        stud.position.set(0, -0.072 * S, dir * (pelvisD * 0.5 + 0.028 * S));
        stud.rotation.x = dir * -0.14;
        trunk.hipsPivot.add(stud);
        studGeo.dispose();
    }

    const torsoMesh = markNamedPart(makeMesh('jarl_torso', torsoSpec.makeTorsoGeo(), matLeather));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.015 * S, L.torsoH * 0.95, { clearance: 0.013 * S, thickness: 0.015 * S, hemFlare: 0.022 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('jarl_tunic', tunicGeo, matTunic)));
    tunicGeo.dispose();

    const cuirassGeo = bakeConvexEdgeHighlight(makeConformedGarmentShell(torsoSpec, L.torsoH * 0.44, L.torsoH * 0.92, { isArmorPlate: true, clearance: 0.009 * S, thickness: 0.018 * S }), 0.10);
    const cuirassMesh = markNamedPart(makeMesh('jarl_cuirass', cuirassGeo, matIron));
    cuirassMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirassMesh);
    cuirassGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.045 * S, 0.145 * S, { overOuterGarment: true, thickness: 0.018 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('jarl_war_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const beltBucklePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.006 * S);
    const buckleDiscGeo = makeLatheProfile([
        [0, 0], [0.048 * S, 0], [0.052 * S, 0.008 * S], [0.046 * S, 0.018 * S], [0, 0.018 * S]
    ], 20);
    const buckleDisc = markNamedPart(makeMesh('jarl_belt_medallion', buckleDiscGeo, matBrass));
    buckleDisc.rotation.x = Math.PI * 0.5;
    buckleDisc.position.set(beltBucklePos[0], beltBucklePos[1], beltBucklePos[2]);
    trunk.torsoPivot.add(buckleDisc);
    buckleDiscGeo.dispose();

    mountSurfaceDecal('jarl_belt_rune_decal', buckleDisc, matRuneDecal, [0.078 * S, 0.078 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045
    });

    const bandolierGeo = makeTorsoConformedStrap(
        torsoSpec,
        [L.torsoW * 0.36, L.torsoH * 0.88, L.torsoD * 0.24],
        [-L.torsoW * 0.42, 0.095 * S, L.torsoD * 0.24],
        { mode: 'cross_chest', clearance: 0.024 * S, strapWidth: 0.052 * S, strapThick: 0.016 * S, inBackMountSpace: false }
    );
    trunk.torsoPivot.add(markNamedPart(makeMesh('jarl_bandolier', bandolierGeo, matLeather)));
    bandolierGeo.dispose();

    for (let i = 0; i < 3; i++) {
        const u = 0.24 + i * 0.26;
        const rPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * (0.26 + u * 0.56), (u - 0.52) * 0.85, 0.022 * S);
        const rivetGeo = new THREE.CylinderGeometry(0.011 * S, 0.013 * S, 0.012 * S, 8);
        const rivet = makeMesh(`bandolier_rivet_${i + 1}`, rivetGeo, matBrass, false);
        rivet.rotation.x = Math.PI * 0.5;
        rivet.position.set(rPos[0], rPos[1], rPos[2]);
        trunk.torsoPivot.add(rivet);
        rivetGeo.dispose();
    }

    const hornPts = [
        [0, 0, 0],
        [-0.035 * S, -0.055 * S, 0.022 * S],
        [-0.052 * S, -0.125 * S, 0.008 * S],
        [-0.032 * S, -0.185 * S, -0.028 * S]
    ];
    const hornGeo = makeTaperedTube(hornPts, [0.028 * S, 0.023 * S, 0.015 * S, 0.006 * S], 14, 10);
    const warHorn = markNamedPart(makeMesh('jarl_war_horn', hornGeo, matBone));
    const hornAnchor = torsoSpec.evalOuterSurfaceAt(0.08 * S, -Math.PI * 0.44, 0.004 * S);
    warHorn.position.set(hornAnchor[0], hornAnchor[1], hornAnchor[2]);
    trunk.torsoPivot.add(warHorn);
    hornGeo.dispose();

    const hornRimGeo = makeLatheProfile([[0, -0.012 * S], [0.032 * S, -0.012 * S], [0.032 * S, 0.012 * S], [0, 0.012 * S]], 12);
    const hornRim = makeMesh('war_horn_rim', hornRimGeo, matBrass, false);
    hornRim.position.set(hornAnchor[0], hornAnchor[1], hornAnchor[2]);
    trunk.torsoPivot.add(hornRim);
    hornRimGeo.dispose();

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.075 * S, Math.PI * 0.44, 0.016 * S);
    const pouchGeo = makeRoundedBox(0.068 * S, 0.082 * S, 0.058 * S, 0.016 * S, 2, 2.4);
    const hipPouch = markNamedPart(makeMesh('jarl_hip_pouch_l', pouchGeo, matLeather));
    hipPouch.position.set(pouchPos[0], pouchPos[1], pouchPos[2]);
    trunk.torsoPivot.add(hipPouch);
    pouchGeo.dispose();

    const neckGeo = new THREE.CylinderGeometry(0.058 * S, 0.066 * S, 0.115 * S, 12);
    const neckMesh = makeMesh('neck_column', neckGeo, matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);
    neckGeo.dispose();

    const gorgetGeo = makeLatheProfile([
        [0, 0], [0.095 * S, 0], [0.105 * S, 0.022 * S], [0.082 * S, 0.048 * S], [0.066 * S, 0.048 * S], [0, 0.032 * S]
    ], 16);
    const gorgetMesh = makeMesh('neck_fur_gorget', gorgetGeo, matWolfPelt);
    gorgetMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.024 * S), 0);
    trunk.upperTorsoHost.add(gorgetMesh);
    gorgetGeo.dispose();

    const mantleY = trunk.toUpperTorsoY(L.torsoH * 0.90);
    const mantleScale = pauldronsTier === 1 ? 0.88 : (pauldronsTier === 3 ? 1.14 : 1.0);
    const mantleArcPts = [
        [L.shoulderHalfW * 0.62, mantleY - 0.08 * S, L.torsoD * 0.56],
        [L.shoulderHalfW * 1.04 * mantleScale, mantleY + 0.018 * S, L.torsoD * 0.18],
        [L.shoulderHalfW * 0.88 * mantleScale, mantleY + 0.036 * S, -L.torsoD * 0.44],
        [0, mantleY + 0.048 * S, -L.torsoD * 0.64],
        [-L.shoulderHalfW * 0.88 * mantleScale, mantleY + 0.036 * S, -L.torsoD * 0.44],
        [-L.shoulderHalfW * 1.04 * mantleScale, mantleY + 0.018 * S, L.torsoD * 0.18],
        [-L.shoulderHalfW * 0.58, mantleY - 0.07 * S, L.torsoD * 0.54]
    ];
    const mantleRadii = [
        0.042 * S, 0.068 * S * mantleScale, 0.076 * S * mantleScale,
        0.084 * S * mantleScale,
        0.076 * S * mantleScale, 0.068 * S * mantleScale, 0.040 * S
    ];
    const mantleBolsterGeo = makeTaperedTube(mantleArcPts, mantleRadii, 24, 12);
    trunk.upperTorsoHost.add(markNamedPart(makeMesh('wolf_pelt_mantle_yoke', mantleBolsterGeo, matWolfPelt)));
    mantleBolsterGeo.dispose();

    const tuftCount = pauldronsTier === 1 ? 6 : 8;
    for (let i = 0; i < tuftCount; i++) {
        const frac = i / (tuftCount - 1);
        const az = -Math.PI * 0.72 + frac * Math.PI * 1.44;
        const ax = Math.sin(az) * L.shoulderHalfW * 0.96 * mantleScale;
        const azPos = -Math.cos(az) * L.torsoD * 0.56 - 0.02 * S;
        const outX = Math.sin(az) * (0.095 + (i % 2) * 0.025) * S * mantleScale;
        const outZ = -Math.cos(az) * (0.085 + (i % 2) * 0.022) * S * mantleScale;
        const tuftPts = [
            [ax * 0.72, mantleY + 0.012 * S, azPos * 0.78],
            [ax + outX * 0.55, mantleY - 0.045 * S, azPos + outZ * 0.55],
            [ax + outX, mantleY - 0.125 * S * mantleScale, azPos + outZ]
        ];
        const tuftGeo = makeTaperedTube(tuftPts, [0.038 * S * mantleScale, 0.028 * S * mantleScale, 0.008 * S], 10, 6, {
            profile: 'blade_lock', widthHint: [Math.cos(az), 0, Math.sin(az)]
        });
        trunk.upperTorsoHost.add(makeMesh(`wolf_pelt_tuft_${i + 1}`, tuftGeo, i % 2 === 0 ? matWolfPelt : matBone));
        tuftGeo.dispose();
    }

    const wolfClaspX = L.shoulderHalfW * 0.54;
    const wolfClaspY = mantleY - 0.048 * S;
    const wolfClaspZ = L.torsoD * 0.58;
    const wolfHeadGeo = makeSmoothBlob(0.052 * S, { scaleX: 0.95, scaleY: 0.85, scaleZ: 1.28, amp: 0.08, seed: 41 });
    const wolfClaspHead = markNamedPart(makeMesh('wolf_clasp_skull', wolfHeadGeo, matWolfPelt));
    wolfClaspHead.position.set(wolfClaspX, wolfClaspY, wolfClaspZ);
    wolfClaspHead.rotation.set(0.28, 0.24, -0.15);
    trunk.upperTorsoHost.add(wolfClaspHead);
    wolfHeadGeo.dispose();

    const wolfSnoutGeo = makeRoundedBox(0.044 * S, 0.036 * S, 0.056 * S, 0.012 * S, 2, 2.3, 0.76);
    const wolfSnout = makeMesh('wolf_clasp_snout', wolfSnoutGeo, matBone);
    wolfSnout.position.set(wolfClaspX + 0.010 * S, wolfClaspY - 0.014 * S, wolfClaspZ + 0.042 * S);
    wolfSnout.rotation.set(0.32, 0.24, -0.12);
    trunk.upperTorsoHost.add(wolfSnout);
    wolfSnoutGeo.dispose();

    for (const sgn of [-1, 1]) {
        const earGeo = makeTaperedTube([[0, 0, 0], [sgn * 0.012 * S, 0.036 * S, -0.006 * S]], [0.014 * S, 0.004 * S], 6, 6);
        const ear = makeMesh(`wolf_clasp_ear_${sgn > 0 ? 'l' : 'r'}`, earGeo, matWolfPelt, false);
        ear.position.set(wolfClaspX + sgn * 0.024 * S, wolfClaspY + 0.026 * S, wolfClaspZ - 0.008 * S);
        trunk.upperTorsoHost.add(ear);
        earGeo.dispose();

        const fangGeo = makeTaperedTube([[0, 0, 0], [0, -0.022 * S, 0.004 * S]], [0.006 * S, 0.0018 * S], 6, 6);
        const fang = makeMesh(`wolf_clasp_fang_${sgn > 0 ? 'l' : 'r'}`, fangGeo, matBone, false);
        fang.position.set(wolfClaspX + 0.008 * S + sgn * 0.012 * S, wolfClaspY - 0.026 * S, wolfClaspZ + 0.056 * S);
        trunk.upperTorsoHost.add(fang);
        fangGeo.dispose();

        const wEyeGeo = new THREE.SphereGeometry(0.0075 * S, 8, 8);
        const wEye = makeMesh(`wolf_clasp_eye_${sgn > 0 ? 'l' : 'r'}`, wEyeGeo, matRune, false);
        wEye.position.set(wolfClaspX + 0.006 * S + sgn * 0.018 * S, wolfClaspY + 0.004 * S, wolfClaspZ + 0.034 * S);
        trunk.upperTorsoHost.add(wEye);
        wEyeGeo.dispose();
    }

    const rightBroochPos = [-L.shoulderHalfW * 0.52, mantleY - 0.044 * S, L.torsoD * 0.56];
    const rBroochGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.028 * S, 0.014 * S], [0, 0.014 * S]], 14);
    const rBrooch = makeMesh('mantle_ring_brooch_r', rBroochGeo, matBrass, false);
    rBrooch.rotation.x = Math.PI * 0.5;
    rBrooch.position.set(rightBroochPos[0], rightBroochPos[1], rightBroochPos[2]);
    trunk.upperTorsoHost.add(rBrooch);
    rBroochGeo.dispose();

    const chainPts = [
        [wolfClaspX - 0.02 * S, wolfClaspY - 0.01 * S, wolfClaspZ + 0.006 * S],
        [0, wolfClaspY - 0.042 * S, L.torsoD * 0.62],
        [rightBroochPos[0] + 0.015 * S, rightBroochPos[1], rightBroochPos[2] + 0.006 * S]
    ];
    const chainGeo = makeTaperedTube(chainPts, 0.0085 * S, 12, 8);
    trunk.upperTorsoHost.add(makeMesh('mantle_brass_chain', chainGeo, matBrass, false));
    chainGeo.dispose();

    if (pauldronsTier >= 2) {
        buildHumanoidCape(torsoSpec, trunk, matWolfPelt, {
            scale: S,
            style: 'full_cape',
            topYFrac: 0.88,
            length: pauldronsTier >= 3 ? 0.78 * S : 0.64 * S,
            topWidth: L.torsoW * 1.18,
            bottomWidthRatio: 1.46,
            thickness: 0.020 * S,
            flareZ: -0.12 * S,
            pleatAmp: 0.018 * S,
            pleatCount: 5,
            claspMat: matBrass
        });
    }

    const headMesh = markNamedPart(makeMesh('jarl_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: L.rEye, irisColor: runeHex, pupilShape: 'round', highlightStyle: 'single',
            showLash: false, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -L.rEye * 0.22
        });

        const browP0 = evalVinylHeadPoint(L.headH, sgn * 10, 7, 0.008 * S);
        const browP1 = evalVinylHeadPoint(L.headH, sgn * 22, 12, 0.010 * S);
        const browP2 = evalVinylHeadPoint(L.headH, sgn * 34, 10, 0.006 * S);
        const browGeo = makeTaperedTube([browP0, browP1, browP2], [0.012 * S, 0.014 * S, 0.008 * S], 8, 6);
        const browMesh = makeMesh(`jarl_brow_${sgn > 0 ? 'l' : 'r'}`, browGeo, matHair, false);
        browMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(browMesh);
        browGeo.dispose();
    }

    const chinPt = evalVinylHeadPoint(L.headH, 0, -48, 0.018 * S);
    const beardGeo = makeSmoothBlob(0.088 * S, { scaleX: 1.24, scaleY: 1.05, scaleZ: 0.82, amp: 0.08, seed: 19 });
    const beardMesh = markNamedPart(makeMesh('jarl_beard_main', beardGeo, matHair));
    beardMesh.position.set(chinPt[0], L.headH * 0.46 + chinPt[1] - 0.018 * S, chinPt[2] + 0.010 * S);
    trunk.headPivot.add(beardMesh);
    beardGeo.dispose();

    const extraBeardMeshes = [{ mesh: beardMesh, partRole: 'beard' }];
    for (const sgn of [-1, 1]) {
        const stacheP0 = evalVinylHeadPoint(L.headH, sgn * 4, -22, 0.014 * S);
        const stacheP1 = evalVinylHeadPoint(L.headH, sgn * 22, -26, 0.016 * S);
        const stacheP2 = evalVinylHeadPoint(L.headH, sgn * 36, -38, 0.010 * S);
        const stacheGeo = makeTaperedTube([stacheP0, stacheP1, stacheP2], [0.016 * S, 0.018 * S, 0.010 * S], 8, 6);
        const stacheMesh = makeMesh(`jarl_mustache_${sgn > 0 ? 'l' : 'r'}`, stacheGeo, matHair, false);
        stacheMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(stacheMesh);
        stacheGeo.dispose();
        extraBeardMeshes.push({ mesh: stacheMesh, partRole: 'beard' });
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH,
        noseStyle: roleProfile.noseStyle === 'none' ? 'broad_veteran' : 'broad_veteran',
        mouthStyle: 'stoic_line',
        extraFeatureMeshes: extraBeardMeshes
    });

    const braidOrigin = [0, L.headH * 0.46 + chinPt[1] - 0.068 * S, chinPt[2] + 0.022 * S];
    const braidPivot = makeBonePivot('braid_pivot', trunk.headPivot, braidOrigin, {
        role: 'beard_braid', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-20, 28], z: [-22, 22] }
    });
    const braidPts = [[0, 0, 0], [0, -0.055 * S, 0.012 * S], [0, -0.115 * S, 0.004 * S]];
    const braidRig = makeSkinnedTube('jarl_beard_braid', braidPts, [0.026 * S, 0.022 * S, 0.011 * S], matHair, {
        boneCount: 2, bonePrefix: 'braid', parent: braidPivot, pinRoot: true
    });
    for (let b = 0; b < braidRig.bones.length; b++) {
        registerJoint(braidRig.bones[b], {
            role: 'beard_braid', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-18, 24], z: [-18, 18] }
        });
    }
    const rBead = 0.026 * S;
    const beadGeo = makeLatheProfile([[0, -0.014 * S], [rBead, -0.014 * S], [rBead * 1.08, 0], [rBead, 0.014 * S], [0, 0.014 * S]], 12);
    const beadMesh = makeMesh('beard_brass_clasp', beadGeo, matBrass, false);
    beadMesh.position.set(0, -0.025 * S, 0.004 * S);
    braidRig.tipBone.add(beadMesh);
    beadGeo.dispose();

    if (headgearStyle === 'horned_helm') {
        const underHair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { underHelmet: true });
        underHair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(underHair.group);

        const helmCfg = {
            style: 'combat_helm',
            crownExpand: 1.11,
            sideExpand: 1.09,
            backExpand: 1.10,
            faceOpenHalfWDeg: 56,
            faceTopElevDeg: 18,
            cheekDropDeg: 14,
            browPeak: 0.018 * S,
            crownRidge: 0.018 * S,
            chinGuard: false
        };
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.14);
        const helmMesh = markNamedPart(makeMesh('jarl_horned_helm', helmGeo, matIron));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const nasalP0 = evalVinylHeadPoint(L.headH, 0, 22, 0.028 * S);
        const nasalP1 = evalVinylHeadPoint(L.headH, 0, -2, 0.032 * S);
        const nasalGeo = makeTaperedTube([nasalP0, nasalP1], [0.016 * S, 0.011 * S], 8, 6, { profile: 'rect', aspect: 0.55 });
        const nasalGuard = makeMesh('helm_nasal_guard', nasalGeo, matBrass);
        nasalGuard.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(nasalGuard);
        nasalGeo.dispose();

        const browBandPts = [];
        for (let i = -3; i <= 3; i++) {
            browBandPts.push(evalVinylHeadPoint(L.headH, i * 24, 22, 0.026 * S));
        }
        const browBandGeo = makeTaperedTube(browBandPts, 0.012 * S, 18, 8, { profile: 'd_trim' });
        const browBand = makeMesh('helm_brow_band', browBandGeo, matBrass);
        browBand.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(browBand);
        browBandGeo.dispose();

        for (const sgn of [-1, 1]) {
            const hBase = evalVinylHeadPoint(L.headH, sgn * 76, 34, 0.022 * S);
            const hMid = [hBase[0] + sgn * 0.105 * S, hBase[1] + 0.048 * S, hBase[2] + 0.022 * S];
            const hTip = [hBase[0] + sgn * 0.148 * S, hBase[1] + 0.155 * S, hBase[2] + 0.052 * S];
            const hornHelmGeo = makeTaperedTube([hBase, hMid, hTip], [0.034 * S, 0.024 * S, 0.006 * S], 14, 10);
            const hornHelm = markNamedPart(makeMesh(`helm_horn_${sgn > 0 ? 'l' : 'r'}`, hornHelmGeo, matBone));
            hornHelm.position.set(0, L.headH * 0.46, 0);
            trunk.headPivot.add(hornHelm);
            hornHelmGeo.dispose();

            const collarGeo = makeTaperedTube([hBase, [hBase[0] + sgn * 0.026 * S, hBase[1] + 0.010 * S, hBase[2] + 0.005 * S]], [0.038 * S, 0.036 * S], 6, 10);
            const collarMesh = makeMesh(`helm_horn_collar_${sgn > 0 ? 'l' : 'r'}`, collarGeo, matBrass, false);
            collarMesh.position.set(0, L.headH * 0.46, 0);
            trunk.headPivot.add(collarMesh);
            collarGeo.dispose();

            if (sgn < 0) {
                const bandPts = [
                    [hMid[0] - 0.006 * S, hMid[1] + 0.006 * S, hMid[2] + 0.002 * S],
                    [hMid[0] - 0.020 * S, hMid[1] + 0.032 * S, hMid[2] + 0.010 * S]
                ];
                const bandGeo = makeTaperedTube(bandPts, [0.026 * S, 0.024 * S], 6, 10);
                const repairBand = makeMesh('helm_horn_repair_band_r', bandGeo, matBrass, false);
                repairBand.position.set(0, L.headH * 0.46, 0);
                trunk.headPivot.add(repairBand);
                bandGeo.dispose();
            }
        }
    } else if (headgearStyle === 'wolf_hood') {
        const underHair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { underHelmet: true });
        underHair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(underHair.group);

        const hoodGeo = makeHoodShell(L.headH, {
            style: 'ranger_pointed',
            expand: 1.12,
            crownExpand: 1.14,
            sideExpand: 1.11,
            faceOpenHalfWDeg: 58,
            faceTopElevDeg: 16,
            tailLength: 0.14 * S,
            foldAmp: 0.008 * S
        });
        const hoodMesh = markNamedPart(makeMesh('jarl_wolf_hood', hoodGeo, matWolfPelt));
        hoodMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();

        const muzzleBase = evalVinylHeadPoint(L.headH, 0, 44, 0.044 * S);
        const cowlSnoutGeo = makeRoundedBox(0.115 * S, 0.072 * S, 0.125 * S, 0.024 * S, 2, 2.3, 0.78);
        const cowlSnout = markNamedPart(makeMesh('wolf_hood_snout', cowlSnoutGeo, matWolfPelt));
        cowlSnout.position.set(0, L.headH * 0.46 + muzzleBase[1], muzzleBase[2] + 0.022 * S);
        cowlSnout.rotation.x = 0.22;
        trunk.headPivot.add(cowlSnout);
        cowlSnoutGeo.dispose();

        const noseTipGeo = makeSmoothBlob(0.020 * S, { scaleX: 1.2, scaleY: 0.85, scaleZ: 0.9, amp: 0.05, seed: 7 });
        const noseTip = makeMesh('wolf_hood_nose', noseTipGeo, matIron, false);
        noseTip.position.set(0, L.headH * 0.46 + muzzleBase[1] - 0.012 * S, muzzleBase[2] + 0.082 * S);
        trunk.headPivot.add(noseTip);
        noseTipGeo.dispose();

        for (const sgn of [-1, 1]) {
            const earBase = evalVinylHeadPoint(L.headH, sgn * 48, 56, 0.026 * S);
            const earTip = [earBase[0] + sgn * 0.036 * S, earBase[1] + 0.095 * S, earBase[2] - 0.012 * S];
            const earGeo = makeTaperedTube([earBase, earTip], [0.032 * S, 0.007 * S], 8, 8);
            const earMesh = makeMesh(`wolf_hood_ear_${sgn > 0 ? 'l' : 'r'}`, earGeo, matWolfPelt);
            earMesh.position.set(0, L.headH * 0.46, 0);
            trunk.headPivot.add(earMesh);
            earGeo.dispose();

            const fangGeo = makeTaperedTube([[0, 0, 0], [0, -0.028 * S, 0.005 * S]], [0.0075 * S, 0.002 * S], 6, 6);
            const fang = makeMesh(`wolf_hood_fang_${sgn > 0 ? 'l' : 'r'}`, fangGeo, matBone, false);
            fang.position.set(sgn * 0.034 * S, L.headH * 0.46 + muzzleBase[1] - 0.032 * S, muzzleBase[2] + 0.056 * S);
            trunk.headPivot.add(fang);
            fangGeo.dispose();

            const hEyeGeo = new THREE.SphereGeometry(0.011 * S, 8, 8);
            const hEye = makeMesh(`wolf_hood_eye_${sgn > 0 ? 'l' : 'r'}`, hEyeGeo, matRune, false);
            hEye.position.set(sgn * 0.044 * S, L.headH * 0.46 + muzzleBase[1] + 0.012 * S, muzzleBase[2] + 0.024 * S);
            trunk.headPivot.add(hEye);
            hEyeGeo.dispose();
        }
    } else {
        const hair = buildStylizedHairstyle(L.headH, 'mohawk', matHair, { hasTail: true, claspMat: matBrass });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        const circletPts = [];
        for (let i = 0; i <= 12; i++) {
            const az = -180 + (i / 12) * 360;
            circletPts.push(evalVinylHeadPoint(L.headH, az, 30, 0.012 * S));
        }
        const circletGeo = makeTaperedTube(circletPts, 0.011 * S, 24, 8, { closed: true, profile: 'd_trim' });
        const circlet = markNamedPart(makeMesh('jarl_iron_circlet', circletGeo, matBrass));
        circlet.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(circlet);
        circletGeo.dispose();

        const crownGemPt = evalVinylHeadPoint(L.headH, 0, 32, 0.018 * S);
        const crownGemGeo = makeRoundedBox(0.028 * S, 0.034 * S, 0.018 * S, 0.006 * S, 2, 2.4);
        const crownGem = makeMesh('circlet_rune_gem', crownGemGeo, matRune, false);
        crownGem.position.set(crownGemPt[0], L.headH * 0.46 + crownGemPt[1], crownGemPt[2]);
        trunk.headPivot.add(crownGem);
        crownGemGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matSkin, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.064 * S, rJoint: 0.054 * S, rEnd: 0.046 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -14,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const upperBandGeo = makeConformedLimbCuff(arm, { segment: 'upper', yStartFrac: 0.14, yEndFrac: 0.44, clearance: 0.013 * S, flareTop: 0.008 * S, flareBot: 0.006 * S });
        arm.upperAttachFrame.add(makeMesh(`arm_ring_${side}`, upperBandGeo, matIron));
        upperBandGeo.dispose();

        const bracerGeo = makeConformedLimbCuff(arm, { segment: 'lower', yStartFrac: 0.30, yEndFrac: 0.88, clearance: 0.015 * S, flareTop: 0.012 * S, flareBot: 0.006 * S });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`bracer_${side}`, bracerGeo, matLeather)));
        bracerGeo.dispose();

        const bracerRuneGeo = makeRoundedBox(0.020 * S, 0.032 * S, 0.016 * S, 0.005 * S, 2, 2.4);
        const bracerRune = makeMesh(`bracer_rune_${side}`, bracerRuneGeo, matRune, false);
        bracerRune.position.set(sgn * 0.056 * S, -L.lowerArmLen * 0.58, 0.018 * S);
        arm.lowerAttachFrame.add(bracerRune);
        bracerRuneGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matLeather, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.012 * S),
                trunk.toUpperTorsoY(L.shoulderLocalY + 0.032 * S),
                0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.13 * S * (0.86 + pauldronsTier * 0.12);
            const pH = 0.145 * S;
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, pH, 0.024 * S, 2.6 / Math.max(0.05, pW), 1.4 / Math.max(0.05, pH), { oval: 0.72 }), 0.14);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matIron));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.44);
            pMesh.position.set(sgn * (pW * 0.36), 0.020 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const pTrimGeo = makeCurvedPatch(pW * 0.88, pH * 0.34, 0.018 * S, 2.4 / Math.max(0.05, pW), 1.0 / Math.max(0.05, pH), { oval: 0.65 });
            const pTrim = makeMesh(`pauldron_trim_${side}`, pTrimGeo, matBrass, false);
            pTrim.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.44);
            pTrim.position.set(sgn * (pW * 0.46), -0.008 * S, 0);
            pPivot.add(pTrim);
            pTrimGeo.dispose();

            if (pauldronsTier >= 3) {
                const spikeGeo = makeTaperedTube([[0, 0, 0], [sgn * 0.045 * S, 0.068 * S, 0]], [0.016 * S, 0.003 * S], 8, 8);
                const spike = makeMesh(`pauldron_spike_${side}`, spikeGeo, matBone, false);
                spike.position.set(sgn * (pW * 0.40), 0.042 * S, 0);
                pPivot.add(spike);
                spikeGeo.dispose();
            }
        }
    }

    const legXLimit = pauldronsTier >= 3 ? 28 : 36;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matTunic, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.072 * S, rJoint: 0.060 * S, rEnd: 0.050 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, { ...leg.jointSpecs.upper, limitsDeg: { x: [-legXLimit, legXLimit], y: [-18, 18], z: [-16, 16] } });
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.076 * S, 0.036 * S, 0.014 * S, 2, 2.4), 0.12);
        const kneeGuard = makeMesh(`knee_guard_${side}`, kneeGeo, matIron);
        kneeGuard.position.set(0, -0.006 * S, 0.054 * S);
        leg.lowerAttachFrame.add(kneeGuard);
        kneeGeo.dispose();

        const furCuffGeo = makeConformedLimbCuff(leg, { segment: 'lower', yStartFrac: 0.30, yEndFrac: 0.56, clearance: 0.018 * S, flareTop: 0.016 * S, flareBot: 0.008 * S });
        leg.lowerAttachFrame.add(makeMesh(`boot_fur_cuff_${side}`, furCuffGeo, matWolfPelt));
        furCuffGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matIron, hardware: matBrass
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.14 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.54], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [L.hipSpreadX + 0.085 * S, 0.04 * S, -0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['weapon_melee']
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [L.hipSpreadX + 0.075 * S, 0.05 * S, 0.05 * S], [0, 0, 0], {
        accepts: ['pickup', 'prop_small']
    });

    addAutoCollider(animGroup, { name: 'col_jarl_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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