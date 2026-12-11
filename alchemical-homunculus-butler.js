// Asset: alchemical_homunculus_butler | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Archetype: humanoid_character | Rig: biped_humanoid | Vinyl Chibi Alchemical Butler + Teapot Backpack

export const meta = {
    id: 'alchemical_homunculus_butler',
    name: 'Alchemical Homunculus Butler with Teapot Backpack',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.50, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs', 'articulated_backpack_lid'],
    sceneTags: ['character', 'butler', 'alchemist', 'homunculus', 'steampunk', 'teapot', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'apothecary_obsidian', options: ['apothecary_obsidian', 'royal_porcelain', 'copper_distillery'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.04, min: 0.90, max: 1.18, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 1, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'monocle_bowler', options: ['monocle_bowler', 'alchemist_goggles', 'bare_neat'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Apothecary Butler', values: { colorway: 'apothecary_obsidian', accentColor: '', buildWidth: 1.04, pauldronsTier: 1, headgearStyle: 'monocle_bowler', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Apprentice Homunculus', values: { colorway: 'apothecary_obsidian', accentColor: '', buildWidth: 0.90, pauldronsTier: 1, headgearStyle: 'bare_neat', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Master Copper Brewer', values: { colorway: 'copper_distillery', accentColor: '', buildWidth: 1.18, pauldronsTier: 3, headgearStyle: 'monocle_bowler', nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Midnight Elixir Service', values: { colorway: 'royal_porcelain', accentColor: '#00E5FF', buildWidth: 1.04, pauldronsTier: 2, headgearStyle: 'alchemist_goggles', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Distillery Attendant', values: { colorway: 'copper_distillery', accentColor: '#FF9E2C', buildWidth: 0.96, pauldronsTier: 2, headgearStyle: 'alchemist_goggles', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['alchemical_silver_serving_tray', 'brass_elixir_teacup_set', 'apothecary_brewing_workbench', 'clockwork_tea_automaton_pet'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeCurvedPatch, makeSubdividedSheet, makeStrutBetween,
        bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint,
        mountPivotAtLocal, makeBonePivot, makeCanvasDecal, mountSurfaceDecal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        bindAutoSkinByAxis, snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['apothecary_obsidian', 'royal_porcelain', 'copper_distillery'], 'apothecary_obsidian');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.90, 1.18, 1.04);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 1);
    const headgearStyle = pick(options.headgearStyle, ['monocle_bowler', 'alchemist_goggles', 'bare_neat'], 'monocle_bowler');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        apothecary_obsidian: {
            coat: '#262B36', vest: '#7C2B3B', shirt: '#F6F1E6', leather: '#4B3222',
            brass: '#D4A24C', teapot: '#2F5C58', skin: '#EFE0D6', hair: '#2A2F3A',
            blush: '#F4978E', elixir: '#2EE6A8', trouser: '#1F232C'
        },
        royal_porcelain: {
            coat: '#2A3F66', vest: '#C9A24B', shirt: '#FAF7F0', leather: '#4A3628',
            brass: '#E2B857', teapot: '#EAE4D8', skin: '#F3E7E2', hair: '#3B3442',
            blush: '#F29CA3', elixir: '#00E5FF', trouser: '#202E4A'
        },
        copper_distillery: {
            coat: '#3B2C26', vest: '#356B52', shirt: '#F5EEDB', leather: '#5A3A22',
            brass: '#D88C54', teapot: '#B8623B', skin: '#EAD7C8', hair: '#3A2820',
            blush: '#EC9385', elixir: '#FF9E2C', trouser: '#2C221E'
        }
    };

    inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.apothecary_obsidian;
    const elixirHex = resolveHex(accentColor, pal.elixir);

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
        rTeapot: 0.118 * S,
        teapotH: 0.22 * S,
        teapotCenterY: 0.24 * S,
        teapotCenterZ: -(0.12 * S + 0.135 * S),
        rGauge: 0.036 * S
    });

    const matSkin = makeMat('mat_butler_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_butler_blush', 'organic_skin', { color: pal.blush, roughness: 0.48, metalness: 0.0 });
    const matCoat = makeMat('mat_butler_coat', 'cloth_accent', { color: pal.coat, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matVest = makeMat('mat_butler_vest', 'primary_surface', { color: pal.vest, roughness: 0.78, metalness: 0.03, microKind: 'cloth_fold' });
    const matShirt = makeMat('mat_butler_shirt', 'secondary_trim', { color: pal.shirt, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matTrouser = makeMat('mat_butler_trouser', 'cloth_accent', { color: pal.trouser, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_butler_leather', 'secondary_trim', { color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather' });
    const matBrass = makeMat('mat_butler_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.30 });
    const matTeapot = makeMat('mat_teapot_ceramic', 'primary_surface', { color: pal.teapot, roughness: 0.34, metalness: 0.18, hdrClearcoat: 0.55, hdrClearcoatRoughness: 0.14 });
    const matHair = makeMat('mat_butler_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matGlass = makeMat('mat_alch_glass', 'glass_clear', {
        color: '#C8F0FF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
    });
    const matElixir = makeMat('mat_alch_elixir', 'emissive_core', {
        color: elixirHex, roughness: 0.14, metalness: 0.08,
        emissive: elixirHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: elixirHex, dayEmissiveIntensity: 0.28,
        nightEmissive: elixirHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matGaugeDecal = makeCanvasDecal('mat_teapot_gauge_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.46;
        ctx.fillStyle = '#F7F1DE';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#3B2C22';
        ctx.lineWidth = w * 0.032;
        ctx.stroke();
        for (let i = 0; i <= 8; i++) {
            const ang = Math.PI * 0.78 + (i / 8) * Math.PI * 1.44;
            const r0 = rad * 0.72;
            const r1 = rad * 0.90;
            ctx.strokeStyle = i >= 6 ? '#C93B4B' : '#2C2622';
            ctx.lineWidth = i % 2 === 0 ? w * 0.028 : w * 0.016;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(ang) * r0, cy + Math.sin(ang) * r0);
            ctx.lineTo(cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1);
            ctx.stroke();
        }
        ctx.fillStyle = '#2C2622';
        ctx.font = `bold ${Math.round(w * 0.11)}px serif`;
        ctx.textAlign = 'center';
        ctx.fillText('BAR', cx, cy + rad * 0.52, w * 0.48);
        const needleAng = -Math.PI * 0.24;
        ctx.strokeStyle = '#C93B4B';
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        ctx.moveTo(cx - Math.cos(needleAng) * rad * 0.16, cy - Math.sin(needleAng) * rad * 0.16);
        ctx.lineTo(cx + Math.cos(needleAng) * rad * 0.68, cy + Math.sin(needleAng) * rad * 0.68);
        ctx.stroke();
        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.12, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.32, metalness: 0.06, nightEmissive: '#FFE8B5', nightEmissiveIntensity: 0.45 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.apothecary_obsidian;
        const eHex = rHex(applied.accentColor, p.elixir);
        if (matByName.mat_butler_skin) matByName.mat_butler_skin.color.set(p.skin);
        if (matByName.mat_butler_blush) matByName.mat_butler_blush.color.set(p.blush);
        if (matByName.mat_butler_coat) matByName.mat_butler_coat.color.set(p.coat);
        if (matByName.mat_butler_vest) matByName.mat_butler_vest.color.set(p.vest);
        if (matByName.mat_butler_shirt) matByName.mat_butler_shirt.color.set(p.shirt);
        if (matByName.mat_butler_trouser) matByName.mat_butler_trouser.color.set(p.trouser);
        if (matByName.mat_butler_leather) matByName.mat_butler_leather.color.set(p.leather);
        if (matByName.mat_butler_brass) matByName.mat_butler_brass.color.set(p.brass);
        if (matByName.mat_teapot_ceramic) matByName.mat_teapot_ceramic.color.set(p.teapot);
        if (matByName.mat_butler_hair) matByName.mat_butler_hair.color.set(p.hair);
        if (matByName.mat_alch_elixir) {
            matByName.mat_alch_elixir.color.set(eHex);
            setDayEmissive(matByName.mat_alch_elixir, eHex, 0.28);
            setNightEmissive(matByName.mat_alch_elixir, eHex, 1.45);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.32);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, Math.max(hipSlice.rz * 2, 0.20 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matTrouser);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('butler_shirt_torso', torsoSpec.makeTorsoGeo(), matShirt));
    trunk.torsoPivot.add(torsoMesh);

    const vestGeo = makeConformedGarmentShell(torsoSpec, 0.03 * S, L.torsoH * 0.90, {
        clearance: 0.012 * S, thickness: 0.012 * S, openFrontDeg: 18, hemFlare: 0.010 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('butler_waistcoat', vestGeo, matVest)));
    vestGeo.dispose();

    const coatGeo = makeConformedGarmentShell(torsoSpec, 0.025 * S, L.torsoH * 0.93, {
        clearance: 0.024 * S, thickness: 0.015 * S, openFrontDeg: 70, lapelFlare: 0.018 * S, hemFlare: 0.018 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('butler_tailcoat', coatGeo, matCoat)));
    coatGeo.dispose();

    const sashGeo = makeConformedGarmentShell(torsoSpec, 0.04 * S, 0.115 * S, {
        overOuterGarment: true, thickness: 0.014 * S
    });
    trunk.torsoPivot.add(makeMesh('butler_waist_sash', sashGeo, matLeather));
    sashGeo.dispose();

    const sashClaspPos = torsoSpec.evalOuterSurfaceAt(0.078 * S, 0, 0.002 * S);
    const sashClaspGeo = makeRoundedBox(0.052 * S, 0.042 * S, 0.020 * S, 0.008 * S, 2, 2.5);
    const sashClasp = makeMesh('butler_sash_clasp', sashClaspGeo, matBrass, false);
    sashClasp.position.set(sashClaspPos[0], sashClaspPos[1], sashClaspPos[2]);
    trunk.torsoPivot.add(sashClasp);
    sashClaspGeo.dispose();

    for (let i = 0; i < 3; i++) {
        const bY = (0.16 + i * 0.068) * S;
        const bPos = torsoSpec.evalSurfaceAt(bY, 0, 0.026 * S);
        const btnGeo = new THREE.SphereGeometry(0.009 * S, 8, 8);
        const btn = makeMesh(`vest_button_${i}`, btnGeo, matBrass, false);
        btn.position.set(bPos[0], bPos[1], bPos[2]);
        trunk.torsoPivot.add(btn);
        btnGeo.dispose();
    }

    const chainPts = [
        torsoSpec.evalOuterSurfaceAt(0.14 * S, 0.05, 0.006 * S),
        torsoSpec.evalOuterSurfaceAt(0.108 * S, 0.32, 0.008 * S),
        torsoSpec.evalOuterSurfaceAt(0.125 * S, 0.62, 0.006 * S)
    ];
    const chainGeo = makeTaperedTube(chainPts, 0.0055 * S, 10, 6);
    trunk.torsoPivot.add(makeMesh('pocket_watch_chain', chainGeo, matBrass, false));
    chainGeo.dispose();

    const lapelPinPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0.56, 0.006 * S);
    const lapelPinGeo = makeLatheProfile([
        [0, -0.004 * S], [0.015 * S, -0.002 * S], [0.017 * S, 0.004 * S], [0.010 * S, 0.009 * S], [0, 0.010 * S]
    ], 12);
    const lapelPin = makeMesh('alch_lapel_emblem', lapelPinGeo, matElixir, false);
    lapelPin.position.set(lapelPinPos[0], lapelPinPos[1], lapelPinPos[2]);
    lapelPin.rotation.set(Math.PI * 0.5, 0, -0.35);
    trunk.torsoPivot.add(lapelPin);
    lapelPinGeo.dispose();

    const coattailPivot = makeBonePivot('coattail_pivot', trunk.hipsPivot, [0, 0.045 * S, -(Math.max(hipSlice.rz, 0.10 * S) + 0.016 * S)], {
        role: 'cloth_root', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-12, 35] }
    });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const tailSheetGeo = makeSubdividedSheet(0.115 * S, 0.25 * S, 0.010 * S, {
            segX: 4, segY: 6, topWidthRatio: 0.92, bottomWidthRatio: 0.62,
            curveZ: -0.045 * S, wrapCurvX: 0.85, centered: false
        });
        tailSheetGeo.translate(sgn * 0.068 * S, 0, 0);
        const tailRig = bindAutoSkinByAxis(`coattail_${side}`, tailSheetGeo, matCoat, {
            boneCount: 2, bonePrefix: `coattail_${side}`, axis: 'y', invert: true, pinRoot: true, parent: coattailPivot
        });
        tailRig.mesh.receiveShadow = false;
        tailSheetGeo.dispose();
    }

    const vialHolster = makeMesh('hip_vial_holster', makeRoundedBox(0.056 * S, 0.072 * S, 0.048 * S, 0.012 * S, 2, 2.4), matLeather);
    vialHolster.position.set(-(pelvisW * 0.5 + 0.014 * S), 0.045 * S, 0.03 * S);
    trunk.hipsPivot.add(vialHolster);

    const rVial = 0.018 * S;
    const vialGlassGeo = makeLatheProfile([
        [0, 0], [rVial * 0.85, 0.004 * S], [rVial, 0.025 * S], [rVial * 0.88, 0.058 * S],
        [rVial * 0.48, 0.074 * S], [rVial * 0.58, 0.084 * S], [0, 0.084 * S]
    ], 12);
    const vialGlass = makeMesh('hip_elixir_vial_glass', vialGlassGeo, matGlass, false);
    vialGlass.position.set(-(pelvisW * 0.5 + 0.016 * S), 0.052 * S, 0.032 * S);
    trunk.hipsPivot.add(vialGlass);
    vialGlassGeo.dispose();

    const vialCoreGeo = makeLatheProfile([
        [0, 0.006 * S], [rVial * 0.72, 0.010 * S], [rVial * 0.78, 0.048 * S], [0, 0.050 * S]
    ], 10);
    const vialCore = makeMesh('hip_elixir_vial_core', vialCoreGeo, matElixir, false);
    vialCore.position.set(-(pelvisW * 0.5 + 0.016 * S), 0.052 * S, 0.032 * S);
    trunk.hipsPivot.add(vialCore);
    vialCoreGeo.dispose();

    const vialCorkGeo = makeLatheProfile([
        [0, 0], [rVial * 0.42, 0], [rVial * 0.52, 0.020 * S], [0, 0.020 * S]
    ], 10);
    const vialCork = makeMesh('hip_elixir_vial_cork', vialCorkGeo, matLeather, false);
    vialCork.position.set(-(pelvisW * 0.5 + 0.016 * S), 0.132 * S, 0.032 * S);
    trunk.hipsPivot.add(vialCork);
    vialCorkGeo.dispose();

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.062 * S, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarGeo = makeLatheProfile([
        [0, 0], [0.062 * S, 0], [0.074 * S, 0.012 * S], [0.078 * S, 0.038 * S],
        [0.066 * S, 0.042 * S], [0.060 * S, 0.014 * S], [0, 0.012 * S]
    ], 16);
    const collarMesh = makeMesh('butler_shirt_collar', collarGeo, matShirt);
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.012 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    const bowtieWingPts = [
        [0.0, -0.010 * S], [0.048 * S, -0.024 * S], [0.056 * S, 0.0], [0.048 * S, 0.024 * S], [0.0, 0.010 * S]
    ];
    for (const sgn of [-1, 1]) {
        const wingGeo = makeBeveledExtrude(bowtieWingPts, 0.014 * S, 0.004 * S, { axis: 'z', bevelSegments: 2 });
        const wing = makeMesh(`butler_bowtie_${sgn > 0 ? 'l' : 'r'}`, wingGeo, matVest, false);
        wing.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.008 * S), 0.078 * S);
        if (sgn < 0) wing.rotation.y = Math.PI;
        trunk.upperTorsoHost.add(wing);
        wingGeo.dispose();
    }
    const bowtieKnotGeo = makeRoundedBox(0.026 * S, 0.026 * S, 0.022 * S, 0.007 * S, 2, 2.4);
    const bowtieKnot = makeMesh('butler_bowtie_gem', bowtieKnotGeo, matElixir, false);
    bowtieKnot.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.008 * S), 0.084 * S);
    trunk.upperTorsoHost.add(bowtieKnot);
    bowtieKnotGeo.dispose();

    for (const sgn of [-1, 1]) {
        const strapGeo = makeTorsoConformedStrap(
            torsoSpec,
            [sgn * L.torsoW * 0.28, L.torsoH * 0.90, L.torsoD * 0.14],
            [sgn * L.torsoW * 0.26, L.torsoH * 0.24, -L.torsoD * 0.46],
            { mode: 'over_shoulder', clearance: 0.032 * S, strapWidth: 0.028 * S, strapThick: 0.010 * S, inBackMountSpace: false }
        );
        const strapMesh = makeMesh(`backpack_harness_strap_${sgn > 0 ? 'l' : 'r'}`, strapGeo, matLeather);
        trunk.torsoPivot.add(strapMesh);
        strapGeo.dispose();
    }

    const headMesh = markNamedPart(makeMesh('butler_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.064 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: elixirHex, pupilShape: 'round', highlightStyle: 'anime_dual',
            showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });

        const blushGeo = makeLatheProfile([[0, -0.003 * S], [0.022 * S, 0], [0, 0.004 * S]], 10);
        const blush = makeMesh(`cheek_blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        blush.rotation.x = Math.PI * 0.5;
        snapToSurface(blush, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.001 * S });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: 'vinyl_button', mouthStyle: 'sculpted_cavity'
    });

    const hair = buildStylizedHairstyle(L.headH, 'knight_parted', matHair, {
        hasAhoge: headgearStyle === 'bare_neat',
        underHelmet: headgearStyle === 'monocle_bowler'
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    if (headgearStyle === 'monocle_bowler') {
        const hatBaseY = L.headH * 0.90;
        const hatGroup = makeMesh('bowler_hat_dome', makeLatheProfile([
            [0, 0], [0.165 * S, 0], [0.168 * S, 0.014 * S], [0.125 * S, 0.020 * S],
            [0.120 * S, 0.115 * S], [0.095 * S, 0.155 * S], [0.045 * S, 0.172 * S], [0, 0.176 * S]
        ], 20), matCoat);
        hatGroup.position.set(-0.018 * S, hatBaseY, -0.010 * S);
        hatGroup.rotation.set(-0.08, 0, -0.14);
        trunk.headPivot.add(markNamedPart(hatGroup));

        const hatBandGeo = makeLatheProfile([
            [0, 0.018 * S], [0.126 * S, 0.018 * S], [0.125 * S, 0.048 * S], [0, 0.048 * S]
        ], 20);
        const hatBand = makeMesh('bowler_hat_band', hatBandGeo, matVest, false);
        hatGroup.add(hatBand);
        hatBandGeo.dispose();

        const hatPinGeo = makeRoundedBox(0.024 * S, 0.024 * S, 0.014 * S, 0.006 * S, 2, 2.4);
        const hatPin = makeMesh('bowler_brass_pin', hatPinGeo, matBrass, false);
        hatPin.position.set(0.118 * S, 0.036 * S, 0.042 * S);
        hatPin.rotation.y = 0.35;
        hatGroup.add(hatPin);
        hatPinGeo.dispose();

        const eyePtR = evalVinylHeadPoint(L.headH, -22, -4, 0.018 * S);
        const rLens = rEye * 1.48;
        const monocleRimGeo = new THREE.TorusGeometry(rLens, 0.0055 * S, 8, 20);
        const monocleRim = markNamedPart(makeMesh('brass_monocle_rim', monocleRimGeo, matBrass, false));
        monocleRim.position.set(eyePtR[0], L.headH * 0.46 + eyePtR[1], eyePtR[2]);
        monocleRim.rotation.y = -0.34;
        trunk.headPivot.add(monocleRim);
        monocleRimGeo.dispose();

        const monocleLensGeo = makeLatheProfile([[0, -0.002 * S], [rLens * 0.94, -0.002 * S], [rLens * 0.94, 0.002 * S], [0, 0.002 * S]], 16);
        const monocleLens = makeMesh('brass_monocle_lens', monocleLensGeo, matGlass, false);
        monocleLens.rotation.x = Math.PI * 0.5;
        monocleRim.add(monocleLens);
        monocleLensGeo.dispose();

        const templePtR = evalVinylHeadPoint(L.headH, -78, -20, 0.010 * S);
        const monocleChainPts = [
            [eyePtR[0] - rLens * 0.85, L.headH * 0.46 + eyePtR[1] - rLens * 0.35, eyePtR[2]],
            [eyePtR[0] - rLens * 1.15, L.headH * 0.46 + eyePtR[1] - rLens * 1.40, eyePtR[2] - 0.035 * S],
            [templePtR[0], L.headH * 0.46 + templePtR[1], templePtR[2]]
        ];
        const monocleChainGeo = makeTaperedTube(monocleChainPts, 0.0032 * S, 10, 6);
        trunk.headPivot.add(makeMesh('brass_monocle_chain', monocleChainGeo, matBrass, false));
        monocleChainGeo.dispose();
    } else if (headgearStyle === 'alchemist_goggles') {
        const goggleStrapPts = [];
        for (let i = 0; i <= 16; i++) {
            const az = -180 + (i / 16) * 360;
            const pt = evalVinylHeadPoint(L.headH, az, 26, 0.018 * S);
            goggleStrapPts.push([pt[0], L.headH * 0.46 + pt[1], pt[2]]);
        }
        const goggleStrapGeo = makeTaperedTube(goggleStrapPts, 0.012 * S, 24, 8, { profile: 'strap', aspect: 0.42, closed: true });
        trunk.headPivot.add(markNamedPart(makeMesh('alchemist_goggle_strap', goggleStrapGeo, matLeather)));
        goggleStrapGeo.dispose();

        const rGoggle = 0.044 * S;
        for (const sgn of [-1, 1]) {
            const gPt = evalVinylHeadPoint(L.headH, sgn * 22, 26, 0.022 * S);
            const cupGeo = makeLatheProfile([
                [0, 0], [rGoggle, 0], [rGoggle * 1.06, 0.010 * S], [rGoggle * 1.02, 0.028 * S],
                [rGoggle * 0.84, 0.028 * S], [rGoggle * 0.84, 0.008 * S], [0, 0.008 * S]
            ], 16);
            const cup = makeMesh(`alchemist_goggle_cup_${sgn > 0 ? 'l' : 'r'}`, cupGeo, matBrass);
            cup.position.set(gPt[0], L.headH * 0.46 + gPt[1], gPt[2]);
            cup.rotation.set(Math.PI * 0.38, sgn * 0.34, 0);
            trunk.headPivot.add(cup);
            cupGeo.dispose();

            const lensGeo = makeLatheProfile([[0, 0.014 * S], [rGoggle * 0.82, 0.014 * S], [rGoggle * 0.82, 0.024 * S], [0, 0.026 * S]], 14);
            cup.add(makeMesh(`alchemist_goggle_lens_${sgn > 0 ? 'l' : 'r'}`, lensGeo, matElixir, false));
            lensGeo.dispose();
        }
        const bridgePt = evalVinylHeadPoint(L.headH, 0, 26, 0.028 * S);
        const bridgeGeo = makeRoundedBox(0.056 * S, 0.016 * S, 0.018 * S, 0.005 * S, 2, 2.4);
        const bridge = makeMesh('alchemist_goggle_bridge', bridgeGeo, matBrass, false);
        bridge.position.set(bridgePt[0], L.headH * 0.46 + bridgePt[1], bridgePt[2]);
        trunk.headPivot.add(bridge);
        bridgeGeo.dispose();
    }

    // ---- HERO BACK FOCAL ANCHOR: ALCHEMICAL TEAPOT BACKPACK ----
    const tpY = trunk.toUpperTorsoY(L.teapotCenterY);
    const tpZ = L.teapotCenterZ;

    const cradleGeo = makeRoundedBox(0.18 * S, 0.24 * S, 0.055 * S, 0.016 * S, 2, 2.4);
    const cradleMesh = markNamedPart(makeMesh('teapot_backpack_cradle', cradleGeo, matLeather));
    cradleMesh.position.set(0, tpY, -(L.torsoD * 0.5 + 0.012 * S));
    trunk.upperTorsoHost.add(cradleMesh);
    cradleGeo.dispose();

    for (const sgn of [-1, 1]) {
        makeStrutBetween(`teapot_mount_strut_${sgn > 0 ? 'l' : 'r'}`,
            [sgn * 0.058 * S, tpY + 0.05 * S, -(L.torsoD * 0.46)],
            [sgn * 0.064 * S, tpY + 0.03 * S, tpZ + 0.02 * S],
            0.014 * S, matBrass, { embed: 0.015 * S, parent: trunk.upperTorsoHost }
        );
        makeStrutBetween(`teapot_lower_strut_${sgn > 0 ? 'l' : 'r'}`,
            [sgn * 0.058 * S, tpY - 0.075 * S, -(L.torsoD * 0.46)],
            [sgn * 0.052 * S, tpY - 0.085 * S, tpZ + 0.015 * S],
            0.013 * S, matBrass, { embed: 0.015 * S, parent: trunk.upperTorsoHost }
        );
    }

    const rTp = L.rTeapot;
    const tpH = L.teapotH;
    const teapotBodyGeo = makeLatheProfile([
        [0, -tpH * 0.50],
        [rTp * 0.68, -tpH * 0.50],
        [rTp * 0.88, -tpH * 0.36],
        [rTp * 1.04, -tpH * 0.08],
        [rTp * 1.00, tpH * 0.18],
        [rTp * 0.78, tpH * 0.40],
        [rTp * 0.62, tpH * 0.48],
        [rTp * 0.68, tpH * 0.52],
        [0, tpH * 0.52]
    ], 22);
    const teapotBody = markNamedPart(makeMesh('teapot_boiler_body', teapotBodyGeo, matTeapot));
    teapotBody.position.set(0, tpY, tpZ);
    trunk.upperTorsoHost.add(teapotBody);
    teapotBodyGeo.dispose();

    const boilerBandGeo = makeLatheProfile([
        [0, -0.018 * S], [rTp * 1.07, -0.018 * S], [rTp * 1.09, 0], [rTp * 1.07, 0.018 * S], [0, 0.018 * S]
    ], 22);
    const boilerBand = makeMesh('teapot_boiler_band', boilerBandGeo, matBrass);
    boilerBand.position.set(0, tpY - 0.006 * S, tpZ);
    trunk.upperTorsoHost.add(boilerBand);
    boilerBandGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [0, tpY - tpH * 0.54, tpZ], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y' }
    });
    const burnerHousingGeo = makeLatheProfile([
        [0, -0.032 * S], [rTp * 0.52, -0.030 * S], [rTp * 0.64, -0.008 * S], [rTp * 0.62, 0.022 * S], [0, 0.022 * S]
    ], 16);
    corePivot.add(makeMesh('teapot_burner_cage', burnerHousingGeo, matBrass));
    burnerHousingGeo.dispose();

    const burnerCoreGeo = makeLatheProfile([
        [0, -0.024 * S], [rTp * 0.44, -0.016 * S], [rTp * 0.48, 0.004 * S], [0, 0.014 * S]
    ], 14);
    corePivot.add(markNamedPart(makeMesh('teapot_alch_ember_core', burnerCoreGeo, matElixir, false)));
    burnerCoreGeo.dispose();

    const lidPivot = mountPivotAtLocal('teapot_lid_pivot', trunk.upperTorsoHost, [0, tpY + tpH * 0.51, tpZ + rTp * 0.62], {
        role: 'lid_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-65, 0] }
    });
    const lidGeo = makeLatheProfile([
        [0, 0], [rTp * 0.64, 0], [rTp * 0.66, 0.012 * S], [rTp * 0.54, 0.038 * S],
        [rTp * 0.24, 0.056 * S], [rTp * 0.14, 0.064 * S], [rTp * 0.22, 0.082 * S],
        [rTp * 0.16, 0.098 * S], [0, 0.104 * S]
    ], 18);
    const lidMesh = markNamedPart(makeMesh('teapot_hinged_lid', lidGeo, matBrass));
    lidMesh.position.set(0, 0, -rTp * 0.62);
    lidPivot.add(lidMesh);
    lidGeo.dispose();

    const hingeKnuckleGeo = makeRoundedBox(0.032 * S, 0.020 * S, 0.022 * S, 0.006 * S, 2, 2.4);
    lidPivot.add(makeMesh('teapot_lid_hinge_knuckle', hingeKnuckleGeo, matBrass, false));
    hingeKnuckleGeo.dispose();

    // Asymmetric Swan-Neck Spout on right (-X) side rising cleanly above shoulder
    const spoutPts = [
        [-rTp * 0.80, tpY - tpH * 0.24, tpZ],
        [-rTp * 1.46, tpY - tpH * 0.12, tpZ - 0.01 * S],
        [-rTp * 1.62, tpY + tpH * 0.28, tpZ + 0.01 * S],
        [-rTp * 1.92, tpY + tpH * 0.64, tpZ + 0.025 * S]
    ];
    const spoutGeo = makeTaperedTube(spoutPts, [0.032 * S, 0.024 * S, 0.019 * S, 0.016 * S], 18, 10);
    trunk.upperTorsoHost.add(markNamedPart(makeMesh('teapot_swan_spout', spoutGeo, matBrass)));
    spoutGeo.dispose();

    const spoutTipGeo = makeLatheProfile([
        [0, -0.008 * S], [0.018 * S, -0.006 * S], [0.024 * S, 0.014 * S], [0.014 * S, 0.020 * S], [0, 0.018 * S]
    ], 12);
    const spoutTip = makeMesh('teapot_spout_nozzle', spoutTipGeo, matTeapot, false);
    spoutTip.position.set(-rTp * 1.92, tpY + tpH * 0.64, tpZ + 0.025 * S);
    spoutTip.rotation.z = 0.58;
    trunk.upperTorsoHost.add(spoutTip);
    spoutTipGeo.dispose();

    const steamWispGeo = makeLatheProfile([
        [0, 0], [0.012 * S, 0.014 * S], [0.016 * S, 0.034 * S], [0.008 * S, 0.056 * S], [0, 0.066 * S]
    ], 10);
    const steamWisp = makeMesh('teapot_elixir_steam_wisp', steamWispGeo, matElixir, false);
    steamWisp.position.set(-rTp * 1.96, tpY + tpH * 0.66, tpZ + 0.025 * S);
    steamWisp.rotation.z = 0.35;
    trunk.upperTorsoHost.add(steamWisp);
    steamWispGeo.dispose();

    // Ornate Brass Loop Handle on left (+X) side
    const handlePts = [
        [rTp * 0.78, tpY + tpH * 0.30, tpZ],
        [rTp * 1.48, tpY + tpH * 0.34, tpZ - 0.01 * S],
        [rTp * 1.56, tpY - tpH * 0.02, tpZ - 0.01 * S],
        [rTp * 1.32, tpY - tpH * 0.30, tpZ],
        [rTp * 0.80, tpY - tpH * 0.28, tpZ]
    ];
    const handleGeo = makeTaperedTube(handlePts, 0.014 * S, 18, 8);
    trunk.upperTorsoHost.add(markNamedPart(makeMesh('teapot_brass_handle', handleGeo, matBrass)));
    handleGeo.dispose();

    // Circular Rear Pressure Gauge + Canvas Decal
    const gaugePts = [];
    for (let i = 0; i < 20; i++) {
        const a = (i / 20) * Math.PI * 2;
        gaugePts.push([Math.cos(a) * L.rGauge, Math.sin(a) * L.rGauge]);
    }
    const gaugeCaseGeo = makeBeveledExtrude(gaugePts, 0.028 * S, 0.004 * S, { axis: 'z', bevelSegments: 2 });
    const gaugeCase = markNamedPart(makeMesh('teapot_pressure_gauge', gaugeCaseGeo, matBrass));
    gaugeCase.position.set(0, tpY + 0.006 * S, tpZ - rTp * 1.02);
    trunk.upperTorsoHost.add(gaugeCase);
    gaugeCaseGeo.dispose();

    const gaugeDialSize = L.rGauge * 1.72;
    mountSurfaceDecal('teapot_gauge_face', gaugeCase, matGaugeDecal, [gaugeDialSize, gaugeDialSize], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045
    });

    // Vertical Glowing Elixir Sight-Glass on Rear-Left of Teapot
    const sightX = rTp * 0.56;
    const sightZ = tpZ - rTp * 0.84;
    const sightGlassGeo = makeLatheProfile([
        [0, -0.058 * S], [0.015 * S, -0.058 * S], [0.015 * S, 0.058 * S], [0, 0.058 * S]
    ], 12);
    const sightGlass = makeMesh('teapot_sight_glass', sightGlassGeo, matGlass, false);
    sightGlass.position.set(sightX, tpY, sightZ);
    trunk.upperTorsoHost.add(sightGlass);
    sightGlassGeo.dispose();

    const sightFluidGeo = makeLatheProfile([
        [0, -0.050 * S], [0.010 * S, -0.050 * S], [0.010 * S, 0.036 * S], [0, 0.036 * S]
    ], 10);
    const sightFluid = makeMesh('teapot_sight_elixir', sightFluidGeo, matElixir, false);
    sightFluid.position.set(sightX, tpY, sightZ);
    trunk.upperTorsoHost.add(sightFluid);
    sightFluidGeo.dispose();

    for (const capY of [-0.062 * S, 0.062 * S]) {
        const capGeo = makeLatheProfile([
            [0, -0.010 * S], [0.020 * S, -0.010 * S], [0.020 * S, 0.010 * S], [0, 0.010 * S]
        ], 12);
        const cap = makeMesh(`teapot_sight_cap_${capY > 0 ? 'top' : 'bot'}`, capGeo, matBrass, false);
        cap.position.set(sightX, tpY + capY, sightZ);
        trunk.upperTorsoHost.add(cap);
        capGeo.dispose();
    }

    // ---- ARMS, WHITE GLOVES & TIERED PAULDRONS ----
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matCoat, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.056 * S, rJoint: 0.047 * S, rEnd: 0.041 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const cuffGeo = makeConformedLimbCuff(arm, {
            yStartFrac: 0.68, yEndFrac: 0.96, clearance: 0.012 * S, flareTop: 0.006 * S, flareBot: 0.008 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`shirt_cuff_${side}`, cuffGeo, matShirt));
        cuffGeo.dispose();

        const cufflinkGeo = new THREE.SphereGeometry(0.009 * S, 8, 8);
        const cufflink = makeMesh(`brass_cufflink_${side}`, cufflinkGeo, matBrass, false);
        cufflink.position.set(sgn * 0.052 * S, -L.lowerArmLen * 0.84, 0);
        arm.lowerAttachFrame.add(cufflink);
        cufflinkGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matShirt, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost,
                [sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0],
                {
                    role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                    limitsDeg: side === 'l' ? { z: [-10, 40] } : { z: [-40, 10] }
                }
            );
            const pW = 0.115 * S * (0.86 + pauldronsTier * 0.12);
            const pGeo = bakeConvexEdgeHighlight(
                makeCurvedPatch(pW, 0.12 * S, 0.020 * S, 2.6 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.12 * S), { oval: 0.75 }),
                0.12
            );
            const pMesh = makeMesh(`epaulet_pauldron_${side}`, pGeo, pauldronsTier === 3 ? matTeapot : matBrass);
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.40);
            pMesh.position.set(sgn * (pW * 0.34), 0.020 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            if (pauldronsTier === 3) {
                const rimGeo = makeRoundedBox(pW * 0.92, 0.014 * S, 0.022 * S, 0.005 * S, 2, 2.4);
                const rim = makeMesh(`pauldron_trim_${side}`, rimGeo, matBrass, false);
                rim.position.set(sgn * (pW * 0.56), 0.004 * S, 0);
                rim.rotation.z = -sgn * 0.42;
                pPivot.add(rim);
                rimGeo.dispose();
            }
        }
    }

    // ---- LEGS & POLISHED SPATS BOOTS ----
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matTrouser, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.068 * S, rJoint: 0.055 * S, rEnd: 0.047 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matHair, hardware: matBrass, trim: matShirt
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    // ---- MANDATORY & ROLE SOCKETS + COLLIDER ----
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [pelvisW * 0.52, 0.05 * S, 0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tome', 'prop_small']
    });
    addSocket('familiar_perch', trunk.upperTorsoHost, [L.shoulderHalfW * 0.82, trunk.toUpperTorsoY(L.shoulderLocalY + 0.08 * S), -0.02 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    addAutoCollider(animGroup, { name: 'col_butler_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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