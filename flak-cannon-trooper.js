// Asset: flak_cannon_trooper | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Heavy anti-air flak ordnance trooper in vinyl_chibi proportions with hinged visor, shell bandolier, and dorsal ammo drum pack.

export const meta = {
    id: 'flak_cannon_trooper',
    name: 'Flak Cannon Trooper',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.52, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs', 'hinged_visor'],
    sceneTags: ['character', 'trooper', 'scifi', 'military', 'flak', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_flak', options: ['olive_flak', 'arctic_aa', 'hazard_corp'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.08, min: 0.92, max: 1.22, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'flak_visor', options: ['flak_visor', 'blast_dome', 'open_comms'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Olive Flak Trooper', values: { colorway: 'olive_flak', accentColor: '', buildWidth: 1.08, pauldronsTier: 2, headgearStyle: 'flak_visor', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Light Spotter', values: { colorway: 'olive_flak', accentColor: '', buildWidth: 0.92, pauldronsTier: 1, headgearStyle: 'open_comms', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Siege AA Juggernaut', values: { colorway: 'hazard_corp', accentColor: '', buildWidth: 1.22, pauldronsTier: 3, headgearStyle: 'blast_dome', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Radar Sentry', values: { colorway: 'arctic_aa', accentColor: '#00E5FF', buildWidth: 1.04, pauldronsTier: 2, headgearStyle: 'blast_dome', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Hazard Flak Chief', values: { colorway: 'hazard_corp', accentColor: '#FF9E2C', buildWidth: 0.98, pauldronsTier: 3, headgearStyle: 'open_comms', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['heavy_flak_cannon', 'aa_ammo_crate', 'flak_shell_projectile', 'mobile_flak_turret'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeVinylHead, makeHelmetShell, makeHelmetVisor, evalVinylHeadPoint,
        mountPivotAtLocal, makeOffsetGroup,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_flak', 'arctic_aa', 'hazard_corp'], 'olive_flak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.92, 1.22, 1.08);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['flak_visor', 'blast_dome', 'open_comms'], 'flak_visor');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        olive_flak: { armor: '#4E5D46', suit: '#353C38', trim: '#4F3B2B', metal: '#525964', brass: '#D4A24C', skin: '#F2C1A0', hair: '#2B303C', visor: '#FF9E2C', core: '#FF9E2C', badgeBg: '#2E342B' },
        arctic_aa: { armor: '#D6DFE8', suit: '#3A4656', trim: '#2E3642', metal: '#6E7A8A', brass: '#C8A45D', skin: '#F4C6A8', hair: '#262A34', visor: '#00E5FF', core: '#00E5FF', badgeBg: '#273140' },
        hazard_corp: { armor: '#D98A2B', suit: '#2E323A', trim: '#473628', metal: '#3F4652', brass: '#E0B24F', skin: '#E8B89A', hair: '#3B2820', visor: '#FF3B6B', core: '#FF9E2C', badgeBg: '#2A2D33' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.olive_flak;
    const coreHex = resolveHex(accentColor, pal.core);
    const visorHex = resolveHex(accentColor, pal.visor);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.44 * S,
        torsoW: 0.35 * S * buildWidth,
        torsoD: 0.25 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.455 * S,
        shoulderLocalY: 0.375 * S,
        shoulderHalfW: 0.205 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.098 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.048 * S,
        packW: 0.28 * S * buildWidth,
        packH: 0.31 * S,
        packD: 0.13 * S
    });

    const matArmor = makeMat('mat_flak_armor', 'primary_surface', { color: pal.armor, roughness: 0.44, metalness: 0.14, microKind: 'panel_lines' });
    const matSuit = makeMat('mat_flak_suit', 'cloth_accent', { color: pal.suit, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_flak_leather', 'secondary_trim', { color: pal.trim, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matMetal = makeMat('mat_flak_metal', 'metal_hardware', { color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matBrass = makeMat('mat_flak_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, hdrClearcoat: 0.40 });
    const matSkin = makeMat('mat_flak_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matHair = makeMat('mat_flak_hair', 'primary_surface', { color: pal.hair, roughness: 0.48, metalness: 0.04, aoBottom: 0.72 });
    const matRubber = makeMat('mat_flak_rubber', 'secondary_trim', { color: '#262A30', roughness: 0.82, metalness: 0.03, microKind: 'rubber' });
    const matVisor = makeMat('mat_flak_visor', 'glass_clear', {
        color: visorHex, roughness: 0.10, metalness: 0.36, hdrClearcoat: 0.85,
        emissive: visorHex, emissiveIntensity: nightMode ? 0.85 : 0.12,
        dayEmissive: visorHex, dayEmissiveIntensity: 0.12, nightEmissive: visorHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });
    const matCore = makeMat('mat_flak_core', 'emissive_core', {
        color: coreHex, roughness: 0.12, metalness: 0.10,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.30, nightEmissive: coreHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const decalBadgeMat = makeCanvasDecal('mat_flak_badge_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.badgeBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.06;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = coreHex;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.16); ctx.lineTo(w * 0.5, h * 0.84);
        ctx.moveTo(w * 0.16, h * 0.5); ctx.lineTo(w * 0.84, h * 0.5);
        ctx.stroke();
        ctx.fillStyle = pal.brass;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.12, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.38, metalness: 0.25 });

    const decalStencilMat = makeCanvasDecal('mat_flak_stencil_decal', (ctx, w, h) => {
        ctx.fillStyle = '#24282E';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.brass;
        for (let i = -2; i < 10; i++) {
            ctx.beginPath();
            ctx.moveTo(i * w * 0.18, 0);
            ctx.lineTo(i * w * 0.18 + w * 0.09, 0);
            ctx.lineTo(i * w * 0.18 - w * 0.04, h * 0.24);
            ctx.lineTo(i * w * 0.18 - w * 0.13, h * 0.24);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#E8ECF0';
        ctx.font = `bold ${Math.round(h * 0.28)}px monospace`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('FLAK-07', w * 0.5, h * 0.54, w * 0.84);
        ctx.fillStyle = pal.brass;
        ctx.font = `bold ${Math.round(h * 0.14)}px monospace`;
        ctx.fillText('AA ORDNANCE', w * 0.5, h * 0.82, w * 0.84);
    }, { width: 512, height: 256, roughness: 0.52, metalness: 0.15 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_flak;
        const cHex = rHex(applied.accentColor, p.core);
        const vHex = rHex(applied.accentColor, p.visor);
        if (matByName.mat_flak_armor) matByName.mat_flak_armor.color.set(p.armor);
        if (matByName.mat_flak_suit) matByName.mat_flak_suit.color.set(p.suit);
        if (matByName.mat_flak_leather) matByName.mat_flak_leather.color.set(p.trim);
        if (matByName.mat_flak_metal) matByName.mat_flak_metal.color.set(p.metal);
        if (matByName.mat_flak_brass) matByName.mat_flak_brass.color.set(p.brass);
        if (matByName.mat_flak_visor) {
            matByName.mat_flak_visor.color.set(vHex);
            setDayEmissive(matByName.mat_flak_visor, vHex, 0.12);
            setNightEmissive(matByName.mat_flak_visor, vHex, 0.85);
        }
        if (matByName.mat_flak_core) {
            matByName.mat_flak_core.color.set(cHex);
            setDayEmissive(matByName.mat_flak_core, cHex, 0.30);
            setNightEmissive(matByName.mat_flak_core, cHex, 1.45);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.072 * S * 1.3);
    const pelvisWrap = makeMesh('pelvis_wrap', makeRoundedBox(pelvisW, 0.15 * S, Math.max(hipSlice.rz * 2, 0.21 * S), 0.042 * S, 2, 2.4, 1.0), matSuit);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);

    const groinGuard = makeMesh('groin_blast_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.11 * S, 0.035 * S, 0.012 * S, 2, 2.3, 0.82), 0.10), matArmor);
    groinGuard.position.set(0, -0.015 * S, hipSlice.rz + 0.012 * S);
    trunk.hipsPivot.add(groinGuard);

    trunk.torsoPivot.add(markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matSuit)));

    const flakVest = markNamedPart(makeMesh('char_flak_vest', makeConformedGarmentShell(torsoSpec, 0.03 * S, L.torsoH * 0.94, { clearance: 0.014 * S, thickness: 0.016 * S, hemFlare: 0.018 * S }), matArmor));
    trunk.torsoPivot.add(flakVest);

    const chestCuirass = markNamedPart(makeMesh('char_chest_cuirass', makeConformedGarmentShell(torsoSpec, L.torsoH * 0.48, L.torsoH * 0.93, { isArmorPlate: true, clearance: 0.010 * S, thickness: 0.020 * S }), matArmor));
    chestCuirass.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(chestCuirass);

    for (let i = 0; i < 2; i++) {
        const ribY = L.torsoH * (0.28 + i * 0.13);
        const ribMesh = markNamedPart(makeMesh(`flak_rib_${i + 1}`, makeConformedGarmentShell(torsoSpec, ribY - 0.022 * S, ribY + 0.022 * S, { isTrimBand: true, thickness: 0.011 * S }), matMetal));
        trunk.torsoPivot.add(ribMesh);
    }

    const beltMesh = markNamedPart(makeMesh('char_belt', makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.135 * S, { overOuterGarment: true, thickness: 0.018 * S }), matLeather));
    trunk.torsoPivot.add(beltMesh);

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.004 * S);
    const beltBuckle = makeMesh('char_belt_buckle', bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.056 * S, 0.028 * S, 0.008 * S, 2, 2.5), 0.12), matBrass);
    beltBuckle.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(beltBuckle);

    for (const [idx, ang] of [-0.72, 0.72].entries()) {
        const pPos = torsoSpec.evalOuterSurfaceAt(0.092 * S, ang, 0.006 * S);
        const pouch = makeMesh(`belt_pouch_${idx === 0 ? 'r' : 'l'}`, makeRoundedBox(0.062 * S, 0.074 * S, 0.044 * S, 0.010 * S, 2, 2.4), matLeather);
        pouch.position.set(pPos[0], pPos[1], pPos[2]);
        pouch.rotation.y = ang;
        trunk.torsoPivot.add(pouch);
        const clasp = makeMesh(`belt_pouch_clasp_${idx === 0 ? 'r' : 'l'}`, makeRoundedBox(0.024 * S, 0.018 * S, 0.012 * S, 0.003 * S, 2, 2.4), matBrass, false);
        clasp.position.set(0, 0.014 * S, 0.022 * S);
        pouch.add(clasp);
    }

    const chestCenterPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0, 0.004 * S);
    const coreHousing = makeMesh('chest_core_housing', makeLatheProfile([[0, 0], [0.048 * S, 0], [0.052 * S, 0.016 * S], [0.042 * S, 0.026 * S], [0, 0.026 * S]], 16), matMetal);
    coreHousing.rotation.x = Math.PI * 0.5;
    coreHousing.position.set(chestCenterPos[0], trunk.toUpperTorsoY(chestCenterPos[1]), chestCenterPos[2] - 0.006 * S);
    trunk.upperTorsoHost.add(coreHousing);

    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [chestCenterPos[0], trunk.toUpperTorsoY(chestCenterPos[1]), chestCenterPos[2] + 0.018 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-180, 180] }
    });
    const coreLens = makeMesh('chest_core_lens', makeRoundedBox(0.046 * S, 0.046 * S, 0.018 * S, 0.016 * S, 2, 2.6), matCore, false);
    corePivot.add(coreLens);

    const badgePos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.74, 0.52, 0.005 * S);
    const badgePlate = makeMesh('chest_badge_plate', makeLatheProfile([[0, 0], [0.036 * S, 0], [0.036 * S, 0.012 * S], [0, 0.012 * S]], 16), matMetal, false);
    badgePlate.rotation.set(Math.PI * 0.5, 0, -0.52);
    badgePlate.position.set(badgePos[0], trunk.toUpperTorsoY(badgePos[1]), badgePos[2] - 0.003 * S);
    trunk.upperTorsoHost.add(badgePlate);
    mountSurfaceDecal('chest_badge_decal', badgePlate, decalBadgeMat, [0.062 * S, 0.062 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: false, parent: badgePlate
    });

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 0.48, 0.004 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.16, -0.68, 0.004 * S);
    const bandolier = markNamedPart(makeMesh('flak_bandolier', makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.014 * S, strapWidth: 0.056 * S, strapThick: 0.012 * S, inBackMountSpace: false
    }), matLeather));
    trunk.torsoPivot.add(bandolier);

    const rShell = 0.013 * S;
    for (let i = 0; i < 4; i++) {
        const u = 0.20 + i * 0.19;
        const shY = L.torsoH * (0.86 - u * 0.62);
        const shAng = 0.44 - u * 1.02;
        const shPos = torsoSpec.evalOuterSurfaceAt(shY, shAng, 0.022 * S);
        const shellGrp = makeOffsetGroup(trunk.torsoPivot, `flak_shell_grp_${i}`, { pos: shPos, rot: [0.15, shAng, 0.58] });
        const casing = makeMesh(`flak_shell_casing_${i}`, makeLatheProfile([[0, 0], [rShell, 0], [rShell, 0.044 * S], [rShell * 0.85, 0.052 * S], [0, 0.052 * S]], 10), matBrass, false);
        casing.position.y = -0.032 * S;
        shellGrp.add(casing);
        const tip = makeMesh(`flak_shell_tip_${i}`, makeLatheProfile([[0, 0], [rShell * 0.84, 0], [rShell * 0.62, 0.016 * S], [0, 0.026 * S]], 10), matMetal, false);
        tip.position.y = 0.018 * S;
        shellGrp.add(tip);
    }

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.058 * S, 0.066 * S, 0.115 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const rCollar = 0.098 * S;
    const blastCollar = markNamedPart(makeMesh('blast_collar', makeLatheProfile([
        [0.068 * S, 0], [rCollar, 0], [rCollar * 1.12, 0.038 * S], [rCollar * 1.06, 0.064 * S], [0.072 * S, 0.064 * S], [0.068 * S, 0]
    ], 18, [1.08, 1.0, 0.96]), matArmor));
    blastCollar.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.022 * S), -0.008 * S);
    trunk.upperTorsoHost.add(blastCollar);

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.064 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: coreHex, pupilShape: 'round', highlightStyle: 'single', showLash: false, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin, vocoderFrame: matMetal, vocoderGlow: matCore }, {
        headH: L.headH,
        noseStyle: headgearStyle === 'blast_dome' ? 'none' : 'chiseled_bridge',
        mouthStyle: headgearStyle === 'blast_dome' ? 'visor_vocoder' : 'stoic_line'
    });

    if (headgearStyle === 'flak_visor') {
        const underHair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { underHelmet: true });
        underHair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(underHair.group);

        const helmCfg = {
            style: 'combat_helm', expand: 1.08, crownExpand: 1.12, sideExpand: 1.10, backExpand: 1.12,
            faceOpenHalfWDeg: 54, faceTopElevDeg: 30, faceBotElevDeg: -34, browOverhang: 0.022 * S, napeFlare: 0.016 * S, chinGuard: false
        };
        const helmMesh = markNamedPart(makeMesh('flak_combat_helm', makeHelmetShell(L.headH, helmCfg), matArmor));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);

        const visorPivotLocal = [0, 0.05 * L.headH, 0.02 * L.headH];
        const visorPivot = mountPivotAtLocal('visor_pivot', trunk.headPivot, [0, L.headH * 0.46 + visorPivotLocal[1], visorPivotLocal[2]], {
            role: 'visor_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-55, 0] }
        });
        const visorMesh = markNamedPart(makeMesh('flak_goggle_visor', makeHelmetVisor(L.headH, {
            ...helmCfg, visorStyle: 'combat_goggle', pivotOrigin: visorPivotLocal
        }), matVisor));
        visorPivot.add(visorMesh);

        for (const sgn of [-1, 1]) {
            const earPos = evalVinylHeadPoint(L.headH, sgn * 90, -2, 0.026 * S);
            const earCup = makeMesh(`helm_earcup_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.044 * S, 0.095 * S, 0.095 * S, 0.018 * S, 2, 2.5), matMetal);
            earCup.position.set(earPos[0], L.headH * 0.46 + earPos[1], earPos[2]);
            trunk.headPivot.add(earCup);
        }

        const antBasePos = evalVinylHeadPoint(L.headH, -88, 12, 0.036 * S);
        const antRod = makeMesh('helm_comm_antenna', makeTaperedTube([
            [antBasePos[0], L.headH * 0.46 + antBasePos[1], antBasePos[2]],
            [antBasePos[0] - 0.012 * S, L.headH * 0.46 + antBasePos[1] + 0.16 * S, antBasePos[2] - 0.028 * S]
        ], [0.009 * S, 0.004 * S], 8, 8), matMetal);
        trunk.headPivot.add(antRod);
        const antTip = makeMesh('helm_antenna_beacon', makeRoundedBox(0.016 * S, 0.016 * S, 0.016 * S, 0.006 * S, 2, 2.5), matCore, false);
        antTip.position.set(antBasePos[0] - 0.012 * S, L.headH * 0.46 + antBasePos[1] + 0.165 * S, antBasePos[2] - 0.028 * S);
        trunk.headPivot.add(antTip);
    } else if (headgearStyle === 'blast_dome') {
        const helmCfg = {
            style: 'eva_helmet', expand: 1.12, crownExpand: 1.15, sideExpand: 1.12, backExpand: 1.14,
            faceOpenHalfWDeg: 56, faceTopElevDeg: 38, faceBotElevDeg: -30, browOverhang: 0.018 * S
        };
        const domeHelm = markNamedPart(makeMesh('flak_blast_dome', makeHelmetShell(L.headH, helmCfg), matArmor));
        domeHelm.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(domeHelm);

        const armoredVisor = markNamedPart(makeMesh('flak_armored_visor', makeHelmetVisor(L.headH, {
            ...helmCfg, visorStyle: 'tactical_armored'
        }), matVisor));
        armoredVisor.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(armoredVisor);

        for (const sgn of [-1, 1]) {
            const cheekPos = evalVinylHeadPoint(L.headH, sgn * 48, -28, 0.032 * S);
            const breather = makeMesh(`dome_breather_${sgn > 0 ? 'l' : 'r'}`, makeLatheProfile([[0, 0], [0.032 * S, 0], [0.028 * S, 0.028 * S], [0, 0.028 * S]], 12), matMetal);
            breather.rotation.set(Math.PI * 0.5, 0, -sgn * 0.55);
            breather.position.set(cheekPos[0], L.headH * 0.46 + cheekPos[1], cheekPos[2]);
            trunk.headPivot.add(breather);
        }

        const browPos = evalVinylHeadPoint(L.headH, 0, 50, 0.034 * S);
        const browCam = makeMesh('dome_brow_sensor', makeRoundedBox(0.068 * S, 0.032 * S, 0.036 * S, 0.008 * S, 2, 2.4), matMetal);
        browCam.position.set(browPos[0], L.headH * 0.46 + browPos[1], browPos[2]);
        trunk.headPivot.add(browCam);
        const browLens = makeMesh('dome_brow_lens', makeRoundedBox(0.026 * S, 0.016 * S, 0.012 * S, 0.004 * S, 2, 2.4), matCore, false);
        browLens.position.set(0, 0, 0.016 * S);
        browCam.add(browLens);
    } else {
        const heroHair = buildStylizedHairstyle(L.headH, 'spiky_hero', matHair, { hasAhoge: true });
        heroHair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(heroHair.group);

        const rCup = 0.052 * S;
        const bandPts = [];
        for (let i = 0; i <= 8; i++) {
            const t = i / 8;
            const az = -90 + t * 180;
            const el = Math.sin(t * Math.PI) * 86;
            const pt = evalVinylHeadPoint(L.headH, az, el, 0.034 * S);
            bandPts.push([pt[0], L.headH * 0.46 + pt[1], pt[2]]);
        }
        trunk.headPivot.add(markNamedPart(makeMesh('comms_headband', makeTaperedTube(bandPts, 0.014 * S, 16, 8, { profile: 'strap', aspect: 1.8 }), matMetal)));

        for (const sgn of [-1, 1]) {
            const earPos = evalVinylHeadPoint(L.headH, sgn * 90, -2, 0.022 * S);
            const cup = makeMesh(`comms_earcup_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.046 * S, rCup * 2, rCup * 1.9, 0.018 * S, 2, 2.5), matArmor);
            cup.position.set(earPos[0], L.headH * 0.46 + earPos[1], earPos[2]);
            trunk.headPivot.add(cup);
        }
        const micStart = evalVinylHeadPoint(L.headH, 86, -12, 0.036 * S);
        const micMid = evalVinylHeadPoint(L.headH, 48, -22, 0.038 * S);
        const micEnd = evalVinylHeadPoint(L.headH, 16, -24, 0.032 * S);
        trunk.headPivot.add(makeMesh('comms_boom_mic', makeTaperedTube([
            [micStart[0], L.headH * 0.46 + micStart[1], micStart[2]],
            [micMid[0], L.headH * 0.46 + micMid[1], micMid[2]],
            [micEnd[0], L.headH * 0.46 + micEnd[1], micEnd[2]]
        ], [0.008 * S, 0.006 * S, 0.011 * S], 12, 8), matMetal));
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matSuit, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.062 * S, rJoint: 0.052 * S, rEnd: 0.044 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        arm.lowerAttachFrame.add(makeMesh(`vambrace_${side}`, makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.14, yEndFrac: 0.86, clearance: 0.015 * S, flareTop: 0.012 * S, flareBot: 0.008 * S
        }), matArmor));

        const elbowGuard = makeMesh(`elbow_guard_${side}`, makeRoundedBox(0.056 * S, 0.062 * S, 0.038 * S, 0.014 * S, 2, 2.4), matMetal);
        elbowGuard.position.set(0, -0.02 * S, -0.048 * S);
        arm.lowerAttachFrame.add(elbowGuard);

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matRubber, { lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.012 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.038 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-8, 40] } : { z: [-40, 8] }
            });
            const pW = 0.135 * S * (0.86 + pauldronsTier * 0.12);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.145 * S, 0.024 * S, 2.6 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.145 * S), { oval: 0.68 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matArmor));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.44);
            pMesh.position.set(sgn * (pW * 0.36), 0.024 * S, 0);
            pPivot.add(pMesh);

            const pTrim = makeMesh(`pauldron_trim_${side}`, makeRoundedBox(pW * 0.72, 0.022 * S, 0.135 * S, 0.006 * S, 2, 2.4), matBrass);
            pTrim.position.set(sgn * (pW * 0.34), 0.036 * S, 0);
            pTrim.rotation.z = -sgn * 0.36;
            pPivot.add(pTrim);

            if (pauldronsTier >= 3) {
                const blastShield = makeMesh(`pauldron_blast_shield_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.15 * S, 0.17 * S, 0.008 * S, 2, 2.3), 0.14), matMetal);
                blastShield.position.set(sgn * (pW * 0.78), 0.048 * S, 0);
                blastShield.rotation.z = -sgn * 0.16;
                pPivot.add(blastShield);

                if (side === 'r') {
                    const podBox = makeMesh('shoulder_rangefinder_pod', bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.068 * S, 0.12 * S, 0.012 * S, 2, 2.4), 0.12), matMetal);
                    podBox.position.set(-pW * 0.38, 0.098 * S, 0.012 * S);
                    pPivot.add(podBox);
                    const podLens = makeMesh('rangefinder_lens', makeRoundedBox(0.042 * S, 0.026 * S, 0.018 * S, 0.006 * S, 2, 2.5), matCore, false);
                    podLens.position.set(0, 0.004 * S, 0.058 * S);
                    podBox.add(podLens);
                }
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matSuit, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.072 * S, rJoint: 0.060 * S, rEnd: 0.050 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        const limScale = roleProfile.limitsScale || 0.85;
        registerJoint(leg.upperBone, { ...leg.jointSpecs.upper, limitsDeg: { x: [Math.round(-36 * limScale), Math.round(32 * limScale)], z: [-18, 18] } });
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneePad = makeMesh(`knee_pad_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.088 * S, 0.042 * S, 0.016 * S, 2, 2.4), 0.10), matArmor);
        kneePad.position.set(0, -0.024 * S, 0.054 * S);
        leg.lowerAttachFrame.add(kneePad);

        leg.lowerAttachFrame.add(makeMesh(`greave_cuff_${side}`, makeConformedLimbCuff(leg, {
            segment: 'lower', yStartFrac: 0.18, yEndFrac: 0.72, clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.008 * S
        }), matArmor));

        if (side === 'r') {
            const thighPouch = makeMesh('thigh_ordnance_pouch_r', makeRoundedBox(0.052 * S, 0.11 * S, 0.084 * S, 0.012 * S, 2, 2.4), matLeather);
            thighPouch.position.set(-0.074 * S, -L.upperLegLen * 0.45, 0.006 * S);
            leg.upperAttachFrame.add(thighPouch);
            const grenade = makeMesh('thigh_flak_grenade_r', makeLatheProfile([[0, 0], [0.022 * S, 0], [0.026 * S, 0.026 * S], [0.022 * S, 0.052 * S], [0, 0.056 * S]], 10), matBrass, false);
            grenade.position.set(-0.012 * S, 0.046 * S, 0.018 * S);
            thighPouch.add(grenade);
        }

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, { leather: matLeather, sole: matRubber, hardware: matMetal }, {
            leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true
        });
    }

    const packBaseZ = -(L.torsoD * 0.5 + 0.022 * S);
    const packY = trunk.toUpperTorsoY(L.torsoH * 0.60);
    const packFrame = markNamedPart(makeMesh('dorsal_pack_frame', bakeConvexEdgeHighlight(makeRoundedBox(L.packW, L.packH, L.packD, 0.022 * S, 2, 2.4), 0.10), matArmor));
    packFrame.position.set(0, packY, packBaseZ - L.packD * 0.42);
    trunk.upperTorsoHost.add(packFrame);

    const stencilPlate = makeMesh('dorsal_stencil_plate', makeRoundedBox(L.packW * 0.76, L.packH * 0.44, 0.018 * S, 0.006 * S, 2, 2.4), matMetal);
    stencilPlate.position.set(0, L.packH * 0.04, -L.packD * 0.5 - 0.005 * S);
    packFrame.add(stencilPlate);
    mountSurfaceDecal('dorsal_stencil_decal', stencilPlate, decalStencilMat, [L.packW * 0.68, L.packH * 0.36], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: false, parent: stencilPlate
    });

    const rDrum = 0.058 * S;
    const drumCount = pauldronsTier >= 3 ? 2 : (pauldronsTier === 2 ? 2 : 1);
    const drumOffsets = drumCount === 2 ? [-L.packW * 0.36, L.packW * 0.36] : [0];
    for (const [idx, dx] of drumOffsets.entries()) {
        const tag = drumCount === 2 ? (idx === 0 ? 'r' : 'l') : 'c';
        const drum = makeMesh(`dorsal_ammo_drum_${tag}`, makeLatheProfile([
            [0, 0], [rDrum, 0], [rDrum * 1.04, 0.03 * S], [rDrum * 1.04, 0.19 * S], [rDrum, 0.22 * S], [0, 0.22 * S]
        ], 14), matMetal);
        drum.position.set(dx, -0.11 * S, -L.packD * 0.14);
        packFrame.add(drum);

        const drumBand = makeMesh(`dorsal_drum_band_${tag}`, makeLatheProfile([
            [0, 0], [rDrum * 1.12, 0], [rDrum * 1.12, 0.028 * S], [0, 0.028 * S]
        ], 14), matBrass, false);
        drumBand.position.set(dx, 0.04 * S, -L.packD * 0.14);
        packFrame.add(drumBand);
    }

    for (const [idx, vx] of [-L.packW * 0.26, L.packW * 0.26].entries()) {
        const vent = makeMesh(`dorsal_exhaust_vent_${idx === 0 ? 'r' : 'l'}`, makeLatheProfile([
            [0, 0], [0.028 * S, 0], [0.036 * S, 0.042 * S], [0.024 * S, 0.042 * S], [0, 0.018 * S]
        ], 12), matMetal);
        vent.rotation.x = Math.PI * 0.85;
        vent.position.set(vx, -L.packH * 0.44, -L.packD * 0.25);
        packFrame.add(vent);
    }

    const packAnt = makeStrutBetween('dorsal_radar_mast', [L.packW * 0.34, L.packH * 0.42, -0.01 * S], [L.packW * 0.36, L.packH * 0.42 + 0.18 * S, -0.04 * S], [0.009 * S, 0.005 * S], matMetal, { embed: 0.015 * S, parent: packFrame });
    if (pauldronsTier >= 3 && packAnt) {
        const radarDish = makeMesh('dorsal_radar_vane', makeRoundedBox(0.095 * S, 0.048 * S, 0.016 * S, 0.006 * S, 2, 2.4), matBrass);
        radarDish.position.set(L.packW * 0.36, L.packH * 0.42 + 0.175 * S, -0.04 * S);
        radarDish.rotation.y = 0.25;
        packFrame.add(radarDish);
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.96, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.62), packBaseZ - L.packD * 0.96], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('shoulder_mount_r', trunk.upperTorsoHost, [-(L.shoulderHalfW + 0.02 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.08 * S), -0.02 * S], [0, 0, 0], {
        accepts: ['weapon_ranged']
    });
    addSocket('thruster_fx', trunk.upperTorsoHost, [0, packY - L.packH * 0.48, packBaseZ - L.packD * 0.65], [0, Math.PI, 0], {
        accepts: ['vfx_thruster']
    });

    addAutoCollider(animGroup, { name: 'col_flak_trooper', type: 'capsule', parentNode: animGroup, layer: 'character' });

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