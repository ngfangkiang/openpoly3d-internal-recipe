// Asset: clockwork_jester_acrobat | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl Chibi Clockwork Jester Acrobat with Twin-Tail Hat, Escapement Core & Back Wind-Up Key

export const meta = {
    id: 'clockwork_jester_acrobat',
    name: 'Clockwork Jester Acrobat with Twin-Tail Hat',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'jester', 'acrobat', 'clockwork', 'steampunk', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_harlequin', options: ['royal_harlequin', 'midnight_brass', 'gilded_carnival'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 0.98, min: 0.88, max: 1.16, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'twin_tail_jester', options: ['twin_tail_jester', 'clockwork_crown', 'masked_acrobat'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Royal Harlequin',
            values: { colorway: 'royal_harlequin', accentColor: '', buildWidth: 0.98, pauldronsTier: 2, headgearStyle: 'twin_tail_jester', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Nimble Tumbler',
            values: { colorway: 'royal_harlequin', accentColor: '', buildWidth: 0.88, pauldronsTier: 1, headgearStyle: 'masked_acrobat', nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Automaton',
            values: { colorway: 'gilded_carnival', accentColor: '', buildWidth: 1.16, pauldronsTier: 3, headgearStyle: 'twin_tail_jester', nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Midnight Clockwork',
            values: { colorway: 'midnight_brass', accentColor: '#00E5FF', buildWidth: 1.04, pauldronsTier: 2, headgearStyle: 'twin_tail_jester', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Clockwork Sovereign',
            values: { colorway: 'gilded_carnival', accentColor: '#FF3B6B', buildWidth: 0.92, pauldronsTier: 3, headgearStyle: 'clockwork_crown', nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['clockwork_jester_scepter', 'juggling_gear_pins', 'brass_windup_key_pack', 'carnival_automaton_stage'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeCogPoints, makeLatheProfile,
        makeTaperedTube, makeCurvedPatch, bakeConvexEdgeHighlight, makeVinylHead, makeHelmetShell,
        mountPivotAtLocal, makeBonePivot, makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeSkinnedTube, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_harlequin', 'midnight_brass', 'gilded_carnival'], 'royal_harlequin');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.16, 0.98);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['twin_tail_jester', 'clockwork_crown', 'masked_acrobat'], 'twin_tail_jester');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        royal_harlequin: {
            primary: '#C93B4B',
            secondary: '#2F6FD6',
            leather: '#4E3222',
            brass: '#D4A24C',
            iron: '#3A414A',
            skin: '#F5DFD0',
            blush: '#FF8A80',
            hair: '#2A2733',
            core: '#FF9E2C'
        },
        midnight_brass: {
            primary: '#4A3168',
            secondary: '#25334C',
            leather: '#2C2630',
            brass: '#D9AE59',
            iron: '#2E343E',
            skin: '#EED6C8',
            blush: '#F27D8D',
            hair: '#222430',
            core: '#00E5FF'
        },
        gilded_carnival: {
            primary: '#2A7F78',
            secondary: '#E6D6BC',
            leather: '#5A3A22',
            brass: '#E2B24E',
            iron: '#3D424B',
            skin: '#F6DFCE',
            blush: '#FF8A80',
            hair: '#3A2820',
            core: '#FF3B6B'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.royal_harlequin;
    const coreHex = resolveHex(accentColor, pal.core);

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
        rDial: 0.056 * S,
        rBell: 0.017 * S
    });

    const matSkin = makeMat('mat_jester_skin', 'organic_skin', { color: pal.skin, roughness: 0.42, metalness: 0.04 });
    const matBlush = makeMat('mat_jester_blush', 'organic_skin', { color: pal.blush, roughness: 0.48, metalness: 0.02 });
    const matPrimary = makeMat('mat_jester_primary', 'cloth_accent', { color: pal.primary, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matSecondary = makeMat('mat_jester_secondary', 'primary_surface', { color: pal.secondary, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_jester_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matBrass = makeMat('mat_jester_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.32 });
    const matIron = makeMat('mat_jester_iron', 'metal_hardware', { color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.84 });
    const matHair = makeMat('mat_jester_hair', 'primary_surface', { color: pal.hair, roughness: 0.48, metalness: 0.04, aoBottom: 0.72 });
    const matGlass = makeMat('mat_jester_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false });
    const matCore = makeMat('mat_jester_core', 'emissive_core', {
        color: coreHex, roughness: 0.12, metalness: 0.10,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.35 : 0.25,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.25,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });

    const matClockDial = makeCanvasDecal('mat_clock_dial_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.47;
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#3A414A';
        ctx.lineWidth = w * 0.025;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.90, 0, Math.PI * 2);
        ctx.stroke();
        for (let i = 0; i < 12; i++) {
            const ang = (i / 12) * Math.PI * 2;
            const inner = i % 3 === 0 ? r * 0.68 : r * 0.76;
            ctx.strokeStyle = i % 3 === 0 ? '#C93B4B' : '#3A414A';
            ctx.lineWidth = i % 3 === 0 ? w * 0.032 : w * 0.018;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(ang) * inner, cy + Math.sin(ang) * inner);
            ctx.lineTo(cx + Math.cos(ang) * r * 0.86, cy + Math.sin(ang) * r * 0.86);
            ctx.stroke();
        }
        ctx.fillStyle = '#3A414A';
        ctx.font = `bold ${Math.round(w * 0.13)}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('XII', cx, cy - r * 0.48, w * 0.34);
        ctx.fillText('VI', cx, cy + r * 0.48, w * 0.34);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.03;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + r * 0.36, cy - r * 0.32);
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx - r * 0.24, cy - r * 0.18);
        ctx.stroke();
    }, { size: 256, clipCircle: true, roughness: 0.36, metalness: 0.06 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_harlequin;
        const c = rHex(applied.accentColor, p.core);
        if (matByName.mat_jester_primary) matByName.mat_jester_primary.color.set(p.primary);
        if (matByName.mat_jester_secondary) matByName.mat_jester_secondary.color.set(p.secondary);
        if (matByName.mat_jester_leather) matByName.mat_jester_leather.color.set(p.leather);
        if (matByName.mat_jester_brass) matByName.mat_jester_brass.color.set(p.brass);
        if (matByName.mat_jester_iron) matByName.mat_jester_iron.color.set(p.iron);
        if (matByName.mat_jester_skin) matByName.mat_jester_skin.color.set(p.skin);
        if (matByName.mat_jester_hair) matByName.mat_jester_hair.color.set(p.hair);
        if (matByName.mat_jester_core) {
            matByName.mat_jester_core.color.set(c);
            setDayEmissive(matByName.mat_jester_core, c, 0.25);
            setNightEmissive(matByName.mat_jester_core, c, 1.35);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, Math.max(hipSlice.rz * 2, 0.20 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matSecondary);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matLeather));
    trunk.torsoPivot.add(torsoMesh);

    const doubletGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.94, { clearance: 0.014 * S, thickness: 0.016 * S, hemFlare: 0.024 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('jester_doublet', doubletGeo, matPrimary)));
    doubletGeo.dispose();

    const corsetGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.48, L.torsoH * 0.90, { isArmorPlate: true, clearance: 0.008 * S, thickness: 0.016 * S });
    const corsetMesh = markNamedPart(makeMesh('jester_corset_plate', corsetGeo, matSecondary));
    corsetMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(corsetMesh);
    corsetGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.06 * S, 0.14 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(makeMesh('jester_waist_belt', beltGeo, matLeather));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.10 * S, 0, 0.003 * S);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.060 * S, 0.050 * S, 0.022 * S, 0.009 * S, 2, 2.5), 0.12);
    const buckleMesh = makeMesh('jester_belt_buckle', buckleGeo, matBrass, false);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();

    const bandolierGeo = makeTorsoConformedStrap(
        torsoSpec,
        [L.torsoW * 0.34, L.torsoH * 0.90, 0.04 * S],
        [-L.torsoW * 0.42, 0.11 * S, 0.04 * S],
        { mode: 'cross_chest', inBackMountSpace: false, strapWidth: 0.036 * S, strapThick: 0.010 * S, clearance: 0.020 * S }
    );
    trunk.torsoPivot.add(markNamedPart(makeMesh('jester_bandolier', bandolierGeo, matLeather)));
    bandolierGeo.dispose();

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.095 * S, Math.PI * 0.44, 0.016 * S);
    const pouchGeo = makeRoundedBox(0.064 * S, 0.074 * S, 0.042 * S, 0.014 * S, 2, 2.4);
    const pouchMesh = markNamedPart(makeMesh('hip_pouch_l', pouchGeo, matLeather));
    pouchMesh.position.set(pouchPos[0], pouchPos[1], pouchPos[2]);
    pouchMesh.rotation.set(0, Math.PI * 0.44, 0.08);
    trunk.torsoPivot.add(pouchMesh);
    pouchGeo.dispose();

    const pouchClaspGeo = makeRoundedBox(0.022 * S, 0.018 * S, 0.014 * S, 0.005 * S, 2, 2.4);
    const pouchClasp = makeMesh('hip_pouch_clasp', pouchClaspGeo, matBrass, false);
    pouchClasp.position.set(0, 0.012 * S, 0.020 * S);
    pouchMesh.add(pouchClasp);
    pouchClaspGeo.dispose();

    const chestSurf = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.68, 0, 0.004 * S);
    const chestDialY = trunk.toUpperTorsoY(L.torsoH * 0.68);
    const dialBezelGeo = makeLatheProfile([
        [0, 0], [L.rDial * 1.14, 0], [L.rDial * 1.14, 0.016 * S],
        [L.rDial * 0.96, 0.022 * S], [L.rDial * 0.88, 0.018 * S], [0, 0.018 * S]
    ], 20);
    const dialBezel = markNamedPart(makeMesh('chest_escapement_bezel', dialBezelGeo, matBrass));
    dialBezel.rotation.x = Math.PI * 0.5;
    dialBezel.position.set(0, chestDialY, chestSurf[2] - 0.006 * S);
    trunk.upperTorsoHost.add(dialBezel);
    dialBezelGeo.dispose();

    const dialFaceGeo = new THREE.CylinderGeometry(L.rDial * 0.86, L.rDial * 0.86, 0.008 * S, 18);
    const dialFace = makeMesh('chest_dial_plate', dialFaceGeo, matIron, false);
    dialFace.rotation.x = Math.PI * 0.5;
    dialFace.position.set(0, chestDialY, chestSurf[2] + 0.010 * S);
    trunk.upperTorsoHost.add(dialFace);
    dialFaceGeo.dispose();

    mountSurfaceDecal('chest_dial_decal', dialFace, matClockDial, [L.rDial * 1.54, L.rDial * 1.54], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0035 * S, conformToSurface: false, parent: dialFace
    });

    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [0, chestDialY, chestSurf[2] + 0.016 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'z' }
    });
    const coreCogGeo = makeBeveledExtrude(makeCogPoints(8, L.rDial * 0.46, L.rDial * 0.28, 0.48), 0.008 * S, 0.002 * S, { axis: 'z', bevelSegments: 2 });
    corePivot.add(makeMesh('chest_core_cog', coreCogGeo, matBrass, false));
    coreCogGeo.dispose();

    const coreGemGeo = new THREE.OctahedronGeometry(L.rDial * 0.22, 1);
    const coreGem = makeMesh('chest_core_gem', coreGemGeo, matCore, false);
    coreGem.position.set(0, 0, 0.005 * S);
    corePivot.add(coreGem);
    coreGemGeo.dispose();

    const dialGlassGeo = new THREE.SphereGeometry(L.rDial * 0.90, 14, 8, 0, Math.PI * 2, 0, Math.PI * 0.38);
    const dialGlass = makeMesh('chest_dial_glass', dialGlassGeo, matGlass, false);
    dialGlass.rotation.x = Math.PI * 0.5;
    dialGlass.position.set(0, chestDialY, chestSurf[2] + 0.006 * S);
    trunk.upperTorsoHost.add(dialGlass);
    dialGlassGeo.dispose();

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.062 * S, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarRingGeo = makeLatheProfile([
        [0, 0], [0.088 * S, 0], [0.098 * S, 0.014 * S], [0.084 * S, 0.030 * S], [0.068 * S, 0.028 * S], [0, 0.028 * S]
    ], 16);
    const collarRing = makeMesh('neck_brass_collar', collarRingGeo, matBrass);
    collarRing.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.018 * S), 0);
    trunk.upperTorsoHost.add(collarRing);
    collarRingGeo.dispose();

    const lappetPts = [[0, 0], [0.044 * S, -0.048 * S], [0, -0.115 * S], [-0.044 * S, -0.048 * S]];
    const lappetGeo = makeBeveledExtrude(lappetPts, 0.014 * S, 0.004 * S, { axis: 'z', bevelSegments: 2 });
    const bellGeo = new THREE.SphereGeometry(L.rBell, 10, 8);
    const collarBaseY = trunk.toUpperTorsoY(L.torsoH - 0.006 * S);
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
        const lMat = i % 2 === 0 ? matPrimary : matSecondary;
        const lappet = makeMesh(`collar_lappet_${i + 1}`, lappetGeo, lMat);
        lappet.position.set(Math.sin(ang) * 0.082 * S, collarBaseY, Math.cos(ang) * 0.078 * S);
        lappet.rotation.set(0, ang, 0);
        lappet.rotateX(-0.78);
        trunk.upperTorsoHost.add(lappet);
        const bell = makeMesh(`collar_bell_${i + 1}`, bellGeo, matBrass, false);
        bell.position.set(0, -0.114 * S, 0.006 * S);
        lappet.add(bell);
    }
    lappetGeo.dispose();

    const backZ = -(L.torsoD * 0.5 + 0.026 * S);
    const backGearboxY = trunk.toUpperTorsoY(L.torsoH * 0.62);
    const gearboxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.17 * S, 0.056 * S, 0.016 * S, 2, 2.4), 0.10);
    const gearbox = markNamedPart(makeMesh('back_clockwork_housing', gearboxGeo, matIron));
    gearbox.position.set(0, backGearboxY, backZ);
    trunk.upperTorsoHost.add(gearbox);
    gearboxGeo.dispose();

    const backCogUpperGeo = makeBeveledExtrude(makeCogPoints(10, 0.052 * S, 0.034 * S, 0.46), 0.014 * S, 0.003 * S, { axis: 'z', bevelSegments: 2 });
    const backCogUpper = makeMesh('back_cog_upper', backCogUpperGeo, matBrass);
    backCogUpper.position.set(0.038 * S, backGearboxY + 0.042 * S, backZ - 0.032 * S);
    trunk.upperTorsoHost.add(backCogUpper);
    backCogUpperGeo.dispose();

    const backCogLowerGeo = makeBeveledExtrude(makeCogPoints(8, 0.038 * S, 0.024 * S, 0.46), 0.014 * S, 0.003 * S, { axis: 'z', bevelSegments: 2 });
    const backCogLower = makeMesh('back_cog_lower', backCogLowerGeo, matBrass);
    backCogLower.position.set(-0.042 * S, backGearboxY - 0.038 * S, backZ - 0.032 * S);
    trunk.upperTorsoHost.add(backCogLower);
    backCogLowerGeo.dispose();

    const windupPivot = mountPivotAtLocal('windup_key_pivot', trunk.upperTorsoHost, [0, backGearboxY, backZ - 0.036 * S], {
        role: 'clockwork_key', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'z' }
    });
    const keyShaftGeo = new THREE.CylinderGeometry(0.014 * S, 0.016 * S, 0.095 * S, 10);
    const keyShaft = markNamedPart(makeMesh('windup_key_shaft', keyShaftGeo, matBrass));
    keyShaft.rotation.x = Math.PI * 0.5;
    keyShaft.position.set(0, 0, -0.042 * S);
    windupPivot.add(keyShaft);
    keyShaftGeo.dispose();

    const keyBowGeo = new THREE.TorusGeometry(0.048 * S, 0.013 * S, 8, 18);
    for (const sgn of [-1, 1]) {
        const bow = makeMesh(`windup_key_bow_${sgn > 0 ? 'l' : 'r'}`, keyBowGeo, matBrass);
        bow.position.set(sgn * 0.052 * S, 0, -0.092 * S);
        windupPivot.add(bow);
    }
    keyBowGeo.dispose();

    const keyHubGeo = new THREE.SphereGeometry(0.022 * S, 10, 8);
    const keyHub = makeMesh('windup_key_hub', keyHubGeo, matCore, false);
    keyHub.position.set(0, 0, -0.092 * S);
    windupPivot.add(keyHub);
    keyHubGeo.dispose();

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.068 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: coreHex, pupilShape: 'round',
            highlightStyle: 'star', showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });
        const blushGeo = new THREE.SphereGeometry(0.032 * L.headH, 10, 8);
        blushGeo.scale(1.35, 0.72, 0.35);
        const blush = makeMesh(`cheek_blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        snapToSurface(blush, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.002 * S });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: 'upturned_cute', mouthStyle: 'sculpted_cavity'
    });

    const hair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, {
        underHelmet: headgearStyle !== 'clockwork_crown', hasAhoge: headgearStyle === 'clockwork_crown'
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    if (headgearStyle === 'twin_tail_jester') {
        const capGeo = makeHelmetShell(L.headH, {
            style: 'dome_helm', expand: 1.07, wallThick: 0.016 * S,
            frontCutRatio: 0.42, sideCutRatio: 0.24, backCutRatio: 0.16
        });
        const capMesh = markNamedPart(makeMesh('jester_hat_cap', capGeo, matPrimary));
        capMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(capMesh);
        capGeo.dispose();

        const browBandPts = [];
        for (let i = 0; i <= 12; i++) {
            const ang = -Math.PI * 0.65 + (i / 12) * Math.PI * 1.3;
            browBandPts.push([Math.sin(ang) * (L.headRx * 1.08), L.headH * 0.68 + Math.cos(ang) * 0.018 * S, Math.cos(ang) * (L.headRz * 1.08)]);
        }
        const browBandGeo = makeTaperedTube(browBandPts, 0.016 * S, 16, 8);
        trunk.headPivot.add(makeMesh('jester_hat_brow_band', browBandGeo, matBrass));
        browBandGeo.dispose();

        const tailConfigs = [
            {
                side: 'l', mat: matPrimary, origin: [0.068 * S, L.headH * 0.88, -0.01 * S],
                pts: [[0, 0, 0], [0.11 * S, 0.12 * S, -0.03 * S], [0.22 * S, 0.05 * S, 0.04 * S], [0.25 * S, -0.08 * S, 0.11 * S]],
                radii: [0.056 * S, 0.048 * S, 0.032 * S, 0.016 * S]
            },
            {
                side: 'r', mat: matSecondary, origin: [-0.068 * S, L.headH * 0.88, -0.01 * S],
                pts: [[0, 0, 0], [-0.12 * S, 0.14 * S, -0.05 * S], [-0.24 * S, 0.08 * S, -0.11 * S], [-0.26 * S, -0.04 * S, -0.16 * S]],
                radii: [0.056 * S, 0.048 * S, 0.032 * S, 0.016 * S]
            }
        ];
        for (const tc of tailConfigs) {
            const tPivot = makeBonePivot(`hat_tail_${tc.side}_pivot`, trunk.headPivot, tc.origin, {
                role: 'hat_tail_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'],
                limitsDeg: { x: [-28, 28], y: [-24, 24], z: [-32, 32] }
            });
            const tRig = makeSkinnedTube(`jester_hat_tail_${tc.side}`, tc.pts, tc.radii, tc.mat, {
                boneCount: 3, bonePrefix: `hat_tail_${tc.side}`, parent: tPivot, tubularSeg: 14, radialSeg: 10
            });
            const tipBell = makeMesh(`hat_tail_bell_${tc.side}`, bellGeo, matBrass, false);
            tipBell.scale.setScalar(1.35);
            tipBell.position.set(tRig.tipLocalPos[0], tRig.tipLocalPos[1], tRig.tipLocalPos[2]);
            tRig.tipBone.add(tipBell);
        }
    } else if (headgearStyle === 'clockwork_crown') {
        const crownBandGeo = makeLatheProfile([
            [0, 0], [L.headRx * 0.96, 0], [L.headRx * 1.04, 0.045 * S],
            [L.headRx * 0.92, 0.052 * S], [L.headRx * 0.86, 0.010 * S], [0, 0.010 * S]
        ], 20);
        const crownBand = markNamedPart(makeMesh('clockwork_crown_band', crownBandGeo, matBrass));
        crownBand.position.set(0, L.headH * 0.78, 0);
        trunk.headPivot.add(crownBand);
        crownBandGeo.dispose();

        const crestCogGeo = makeBeveledExtrude(makeCogPoints(12, 0.082 * S, 0.054 * S, 0.45), 0.014 * S, 0.003 * S, { axis: 'z', bevelSegments: 2 });
        const crestCog = markNamedPart(makeMesh('clockwork_crown_cog', crestCogGeo, matBrass));
        crestCog.position.set(0, L.headH * 0.92, L.headRz * 0.76);
        trunk.headPivot.add(crestCog);
        crestCogGeo.dispose();

        const crownGemGeo = new THREE.OctahedronGeometry(0.028 * S, 0);
        const crownGem = makeMesh('clockwork_crown_gem', crownGemGeo, matCore, false);
        crownGem.position.set(0, L.headH * 0.92, L.headRz * 0.84);
        trunk.headPivot.add(crownGem);
        crownGemGeo.dispose();
    } else {
        const maskGeo = makeCurvedPatch(0.24 * S, 0.095 * S, 0.012 * S, 3.6 / Math.max(0.1, 0.24 * S), 1.4 / Math.max(0.05, 0.095 * S), { oval: 0.78 });
        const maskMesh = markNamedPart(makeMesh('acrobat_domino_mask', maskGeo, matSecondary));
        maskMesh.position.set(0, L.headH * 0.47, L.headRz * 0.94);
        trunk.headPivot.add(maskMesh);
        maskGeo.dispose();

        const beretGeo = makeLatheProfile([
            [0, 0], [0.11 * S, 0.006 * S], [0.15 * S, 0.036 * S], [0.11 * S, 0.072 * S], [0, 0.082 * S]
        ], 18);
        const beret = markNamedPart(makeMesh('acrobat_beret', beretGeo, matPrimary));
        beret.position.set(0.045 * S, L.headH * 0.86, -0.01 * S);
        beret.rotation.set(-0.08, 0, -0.24);
        trunk.headPivot.add(beret);
        beretGeo.dispose();

        const plumePts = [[0, 0, 0], [0.04 * S, 0.08 * S, -0.02 * S], [0.09 * S, 0.14 * S, -0.06 * S]];
        const plumeGeo = makeTaperedTube(plumePts, [0.014 * S, 0.020 * S, 0.005 * S], 10, 6, { profile: 'ribbon', aspect: 0.35 });
        const plume = makeMesh('acrobat_plume', plumeGeo, matBrass);
        plume.position.set(0.09 * S, 0.04 * S, 0.02 * S);
        beret.add(plume);
        plumeGeo.dispose();
    }

    const wristStudGeo = makeBeveledExtrude(makeCogPoints(6, 0.018 * S, 0.011 * S, 0.48), 0.008 * S, 0.002 * S, { axis: 'z', bevelSegments: 1 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const armMat = side === 'l' ? matPrimary : matSecondary;
        const cuffMat = side === 'l' ? matSecondary : matPrimary;
        const arm = makeSkinnedLimb(`arm_${side}`, armMat, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.056 * S, rJoint: 0.046 * S, rEnd: 0.040 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const cuffGeo = makeConformedLimbCuff(arm, { clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.008 * S });
        arm.lowerAttachFrame.add(makeMesh(`jester_cuff_${side}`, cuffGeo, cuffMat));
        cuffGeo.dispose();

        const stud = makeMesh(`wrist_gear_${side}`, wristStudGeo, matBrass, false);
        stud.position.set(sgn * 0.046 * S, -L.lowerArmLen * 0.65, 0);
        stud.rotation.y = sgn * Math.PI * 0.5;
        arm.lowerAttachFrame.add(stud);

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [sgn * (L.shoulderHalfW - 0.012 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.125 * S * (0.86 + pauldronsTier * 0.10);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.135 * S, 0.020 * S, 2.8 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.135 * S), { oval: 0.74 }), 0.12);
            const pMesh = makeMesh(`pauldron_${side}`, pGeo, matBrass);
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.40);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            if (pauldronsTier >= 3) {
                const pBell = makeMesh(`pauldron_bell_${side}`, bellGeo, matCore, false);
                pBell.position.set(sgn * (pW * 0.72), -0.012 * S, 0);
                pPivot.add(pBell);
            }
        }
    }
    wristStudGeo.dispose();

    const kneeCogGeo = makeBeveledExtrude(makeCogPoints(8, 0.030 * S, 0.019 * S, 0.46), 0.012 * S, 0.002 * S, { axis: 'z', bevelSegments: 1 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const legMat = side === 'l' ? matSecondary : matPrimary;
        const leg = makeSkinnedLimb(`leg_${side}`, legMat, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.066 * S, rJoint: 0.054 * S, rEnd: 0.046 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        const relaxedUpper = { ...leg.jointSpecs.upper, limitsDeg: { x: [-48, 48], y: [-24, 24], z: [-28, 28] } };
        registerJoint(leg.upperBone, relaxedUpper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneeCog = makeMesh(`knee_gear_${side}`, kneeCogGeo, matBrass, false);
        kneeCog.position.set(0, -0.01 * S, 0.054 * S);
        leg.lowerAttachFrame.add(kneeCog);

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        const bootRes = buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matIron, hardware: matBrass
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });

        if (bootRes && bootRes.group) {
            const toePts = [[0, 0.022 * S, 0.105 * S], [0, 0.030 * S, 0.155 * S], [0, 0.064 * S, 0.180 * S]];
            const toeGeo = makeTaperedTube(toePts, [0.026 * S, 0.017 * S, 0.009 * S], 10, 8);
            bootRes.group.add(makeMesh(`jester_curled_toe_${side}`, toeGeo, legMat));
            toeGeo.dispose();

            const toeBell = makeMesh(`jester_toe_bell_${side}`, bellGeo, matBrass, false);
            toeBell.scale.setScalar(0.85);
            toeBell.position.set(0, 0.068 * S, 0.184 * S);
            bootRes.group.add(toeBell);
        }
    }
    kneeCogGeo.dispose();
    bellGeo.dispose();

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -(L.torsoD * 0.52 + 0.06 * S)], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [L.torsoW * 0.52, 0.08 * S, 0.04 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'prop_small']
    });
    addSocket('hip_holster_r', trunk.hipsPivot, [-L.torsoW * 0.52, 0.08 * S, 0.02 * S], [0, -Math.PI * 0.5, 0], {
        accepts: ['weapon_melee', 'tool']
    });

    addAutoCollider(animGroup, { name: 'col_char_body', type: 'capsule', parentNode: animGroup, layer: 'character' });
    addCollider({
        name: 'col_char_head', type: 'sphere', parentNode: trunk.headPivot,
        center: [0, L.headH * 0.46, 0], radius: L.headRx * 1.08, layer: 'character'
    });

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