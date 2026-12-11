// Asset: hobgoblin | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Role: Militarized Vinyl-Chibi Hobgoblin Warlord (orc_monster track, biped_humanoid hybrid rig)
// Features: Tusked jaw + pointed ears, 3 headgear styles, tiered lamellar pauldrons, back war-boss decal

export const meta = {
    id: 'hobgoblin',
    name: 'Hobgoblin',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.50, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'hobgoblin', 'orc', 'monster', 'warrior', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_legion', options: ['crimson_legion', 'iron_raider', 'ash_berserker'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.16, min: 0.96, max: 1.28, step: 0.08 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'iron_kabuto', options: ['bare_mohawk', 'iron_kabuto', 'war_helm'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Crimson Legionary',
            values: { colorway: 'crimson_legion', accentColor: '', buildWidth: 1.16, pauldronsTier: 2, headgearStyle: 'iron_kabuto', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Raider Skirmisher',
            values: { colorway: 'iron_raider', accentColor: '', buildWidth: 0.96, pauldronsTier: 1, headgearStyle: 'bare_mohawk', nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Iron Warlord',
            values: { colorway: 'crimson_legion', accentColor: '', buildWidth: 1.28, pauldronsTier: 3, headgearStyle: 'war_helm', nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Ash Berserker',
            values: { colorway: 'ash_berserker', accentColor: '#FF9E2C', buildWidth: 1.16, pauldronsTier: 2, headgearStyle: 'war_helm', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Mohawk Champion',
            values: { colorway: 'iron_raider', accentColor: '#00E5FF', buildWidth: 1.04, pauldronsTier: 3, headgearStyle: 'bare_mohawk', nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['hobgoblin_cleaver_blade', 'iron_buckler_shield', 'goblin_war_banner', 'dungeon_watch_brazier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeCurvedPatch, makeTaperedTube, makeLoftSurface,
        bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint, makeHelmetShell, makeHelmetVisor,
        mountPivotAtLocal, makeCanvasDecal, mountSurfaceDecal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_legion', 'iron_raider', 'ash_berserker'], 'crimson_legion');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.96, 1.28, 1.16);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['bare_mohawk', 'iron_kabuto', 'war_helm'], 'iron_kabuto');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        crimson_legion: {
            skin: '#C86442', lip: '#9E4630', cloth: '#A62B38', leather: '#4F3321',
            iron: '#3E4550', brass: '#D4A24C', hair: '#262A34', ivory: '#F2E7D0', gem: '#FF9E2C'
        },
        iron_raider: {
            skin: '#9A884B', lip: '#756435', cloth: '#374A67', leather: '#463529',
            iron: '#64707E', brass: '#C48B44', hair: '#33251E', ivory: '#EFE5CE', gem: '#00E5FF'
        },
        ash_berserker: {
            skin: '#A85B4C', lip: '#7E3D33', cloth: '#2E333B', leather: '#3D2A20',
            iron: '#323842', brass: '#DFAC42', hair: '#242830', ivory: '#EDE2CC', gem: '#FF3B6B'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.crimson_legion;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.205 * S,
        torsoH: 0.44 * S,
        torsoW: 0.35 * S * buildWidth,
        torsoD: 0.25 * S,
        hipY: 0.67 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S,
        shoulderHalfW: 0.205 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.10 * S * buildWidth,
        upperLegLen: 0.315 * S,
        lowerLegLen: 0.315 * S,
        soleH: 0.044 * S
    });

    const matSkin = makeMat('mat_hob_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matLip = makeMat('mat_hob_lip', 'organic_skin', { color: pal.lip, roughness: 0.48, metalness: 0.02 });
    const matCavity = makeMat('mat_hob_cavity', 'organic_skin', { color: '#3B181A', roughness: 0.76, metalness: 0.0 });
    const matCloth = makeMat('mat_hob_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_hob_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matIron = makeMat('mat_hob_iron', 'primary_surface', { color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal' });
    const matBrass = makeMat('mat_hob_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, hdrClearcoat: 0.35 });
    const matHair = makeMat('mat_hob_hair', 'primary_surface', { color: pal.hair, roughness: 0.48, metalness: 0.04, aoBottom: 0.72 });
    const matIvory = makeMat('mat_hob_ivory', 'secondary_trim', { color: pal.ivory, roughness: 0.34, metalness: 0.02, microKind: 'horn_bone' });
    const matGem = makeMat('mat_hob_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.10,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.4 : 0.22,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.4, nightUseAccent: true
    });
    const matVisor = makeMat('mat_hob_visor', 'glass_clear', {
        color: '#1E2530', roughness: 0.10, metalness: 0.32,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.1 : 0.18,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.18,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.1, nightUseAccent: true
    });

    const clanDecalMat = makeCanvasDecal('mat_hob_clan_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = pal.cloth;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = pal.brass;
        ctx.beginPath();
        ctx.moveTo(cx, cy - h * 0.30);
        ctx.lineTo(cx + w * 0.22, cy + h * 0.10);
        ctx.lineTo(cx, cy + h * 0.26);
        ctx.lineTo(cx - w * 0.22, cy + h * 0.10);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#242830';
        ctx.beginPath();
        ctx.moveTo(cx - w * 0.14, cy - h * 0.04);
        ctx.lineTo(cx - w * 0.04, cy - h * 0.01);
        ctx.lineTo(cx - w * 0.11, cy + h * 0.06);
        ctx.closePath();
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(cx + w * 0.14, cy - h * 0.04);
        ctx.lineTo(cx + w * 0.04, cy - h * 0.01);
        ctx.lineTo(cx + w * 0.11, cy + h * 0.06);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = pal.ivory;
        ctx.font = `bold ${Math.round(h * 0.11)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText('IX', cx, cy + h * 0.38, w * 0.45);
    }, { size: 256, clipCircle: true, roughness: 0.45, metalness: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_legion;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_hob_skin) matByName.mat_hob_skin.color.set(p.skin);
        if (matByName.mat_hob_lip) matByName.mat_hob_lip.color.set(p.lip);
        if (matByName.mat_hob_cloth) matByName.mat_hob_cloth.color.set(p.cloth);
        if (matByName.mat_hob_leather) matByName.mat_hob_leather.color.set(p.leather);
        if (matByName.mat_hob_iron) matByName.mat_hob_iron.color.set(p.iron);
        if (matByName.mat_hob_brass) matByName.mat_hob_brass.color.set(p.brass);
        if (matByName.mat_hob_hair) matByName.mat_hob_hair.color.set(p.hair);
        if (matByName.mat_hob_gem) {
            matByName.mat_hob_gem.color.set(g);
            setDayEmissive(matByName.mat_hob_gem, g, 0.22);
            setNightEmissive(matByName.mat_hob_gem, g, 1.4);
        }
        if (matByName.mat_hob_visor) {
            setDayEmissive(matByName.mat_hob_visor, g, 0.18);
            setNightEmissive(matByName.mat_hob_visor, g, 1.1);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });
    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });

    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.072 * S * 1.32);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.21 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, pelvisD, 0.044 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const tassetGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.115 * S, 0.14 * S, 0.016 * S, 1.6 / Math.max(0.05, 0.115 * S), 0.7 / Math.max(0.05, 0.14 * S), { oval: 0.45 }), 0.12);
        const tasset = makeMesh(`hip_tasset_${side}`, tassetGeo, side === 'l' ? matIron : matLeather);
        tasset.position.set(sgn * (pelvisW * 0.48), -0.02 * S, 0.012 * S);
        tasset.rotation.set(0.06, sgn * Math.PI * 0.48, -sgn * 0.14);
        trunk.hipsPivot.add(tasset);
        tassetGeo.dispose();
    }

    const frontTassetGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.14 * S, 0.16 * S, 0.016 * S, 1.4 / Math.max(0.05, 0.14 * S), 0.6 / Math.max(0.05, 0.16 * S), { oval: 0.35 }), 0.10);
    const frontTasset = makeMesh('front_loin_tasset', frontTassetGeo, matCloth);
    frontTasset.position.set(0, -0.03 * S, pelvisD * 0.49);
    frontTasset.rotation.set(-0.08, 0, 0);
    trunk.hipsPivot.add(frontTasset);
    frontTassetGeo.dispose();

    const backTassetGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.16 * S, 0.15 * S, 0.016 * S, 1.4 / Math.max(0.05, 0.16 * S), 0.5 / Math.max(0.05, 0.15 * S), { oval: 0.35 }), 0.10);
    const backTasset = makeMesh('back_loin_tasset', backTassetGeo, matLeather);
    backTasset.position.set(0, -0.025 * S, -pelvisD * 0.49);
    backTasset.rotation.set(0.10, Math.PI, 0);
    trunk.hipsPivot.add(backTasset);
    backTassetGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('hob_torso', torsoSpec.makeTorsoGeo(), matLeather));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.92, { clearance: 0.012 * S, thickness: 0.014 * S, hemFlare: 0.022 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('hob_gambeson', tunicGeo, matCloth)));
    tunicGeo.dispose();

    const cuirassGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.45, L.torsoH * 0.92, { isArmorPlate: true, clearance: 0.008 * S, thickness: 0.018 * S });
    const cuirassMesh = markNamedPart(makeMesh('hob_cuirass', cuirassGeo, matIron));
    cuirassMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirassMesh);
    cuirassGeo.dispose();

    const ribGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.54, L.torsoH * 0.62, { isTrimBand: true, thickness: 0.010 * S });
    const ribMesh = markNamedPart(makeMesh('lamellar_trim_band', ribGeo, matBrass));
    ribMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(ribMesh);
    ribGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.05 * S, 0.14 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('hob_war_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.004 * S);
    const buckleMesh = makeMesh('belt_buckle', makeRoundedBox(0.068 * S, 0.058 * S, 0.024 * S, 0.009 * S, 2, 2.5), matBrass);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);

    const gemGeo = makeLatheProfile([[0, -0.014 * S], [0.018 * S, 0], [0, 0.014 * S]], 8);
    const buckleGem = makeMesh('belt_war_gem', gemGeo, matGem, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.012 * S);
    buckleGem.rotation.x = Math.PI * 0.5;
    trunk.torsoPivot.add(buckleGem);
    gemGeo.dispose();

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.095 * S, -Math.PI * 0.38, 0.018 * S);
    const pouchGeo = makeRoundedBox(0.066 * S, 0.076 * S, 0.048 * S, 0.012 * S, 2, 2.4);
    const pouchMesh = makeMesh('belt_trophy_pouch', pouchGeo, matLeather);
    pouchMesh.position.set(pouchPos[0], pouchPos[1], pouchPos[2]);
    pouchMesh.rotation.set(0, -Math.PI * 0.38, 0.06);
    trunk.torsoPivot.add(pouchMesh);
    pouchGeo.dispose();

    const pouchClasp = makeMesh('pouch_clasp', makeRoundedBox(0.024 * S, 0.022 * S, 0.014 * S, 0.004 * S, 2, 2.4), matBrass, false);
    pouchClasp.position.set(pouchPos[0] - 0.020 * S, pouchPos[1] + 0.004 * S, pouchPos[2] + 0.014 * S);
    pouchClasp.rotation.y = -Math.PI * 0.38;
    trunk.torsoPivot.add(pouchClasp);

    const bandStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.88, Math.PI * 0.32, 0.010 * S);
    const bandEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -Math.PI * 0.28, 0.010 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, bandStart, bandEnd, {
        mode: 'cross_chest', inBackMountSpace: false, clearance: 0.024 * S, strapWidth: 0.042 * S, strapThick: 0.011 * S
    });
    const bandolierMesh = markNamedPart(makeMesh('war_bandolier', bandolierGeo, matLeather));
    trunk.torsoPivot.add(bandolierMesh);
    bandolierGeo.dispose();

    const backBossPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.66, Math.PI, 0.016 * S);
    const backBossGeo = makeLatheProfile([
        [0, -0.014 * S],
        [0.095 * S, -0.014 * S],
        [0.102 * S, 0.0],
        [0.092 * S, 0.018 * S],
        [0, 0.024 * S]
    ], 20);
    const backBossMesh = markNamedPart(makeMesh('back_shield_boss', backBossGeo, matIron));
    backBossMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.66), backBossPos[2]);
    backBossMesh.rotation.x = -Math.PI * 0.5;
    trunk.upperTorsoHost.add(backBossMesh);
    backBossGeo.dispose();

    mountSurfaceDecal('clan_emblem_decal', backBossMesh, clanDecalMat, [0.155 * S, 0.155 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.005 * S, conformToSurface: 'auto'
    });

    const rollPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.28, Math.PI, 0.028 * S);
    const rollGeo = makeLatheProfile([
        [0, -0.125 * S],
        [0.044 * S, -0.125 * S],
        [0.050 * S, -0.095 * S],
        [0.052 * S, 0.0],
        [0.050 * S, 0.095 * S],
        [0.044 * S, 0.125 * S],
        [0, 0.125 * S]
    ], 14);
    const rollMesh = makeMesh('back_war_kit_roll', rollGeo, matCloth);
    rollMesh.position.set(0, L.torsoH * 0.28, rollPos[2]);
    rollMesh.rotation.z = Math.PI * 0.5;
    trunk.torsoPivot.add(rollMesh);
    rollGeo.dispose();

    for (const sgn of [-1, 1]) {
        const strapRingGeo = new THREE.TorusGeometry(0.053 * S, 0.007 * S, 6, 14);
        const strapRing = makeMesh(`back_kit_strap_${sgn > 0 ? 'l' : 'r'}`, strapRingGeo, matLeather, false);
        strapRing.position.set(sgn * 0.072 * S, L.torsoH * 0.28, rollPos[2]);
        strapRing.rotation.y = Math.PI * 0.5;
        trunk.torsoPivot.add(strapRing);
        strapRingGeo.dispose();
    }

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.060 * S, 0.068 * S, 0.115 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.014 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const gorgetGeo = makeLatheProfile([
        [0.064 * S, 0.0],
        [0.106 * S, 0.006 * S],
        [0.110 * S, 0.026 * S],
        [0.088 * S, 0.048 * S],
        [0.066 * S, 0.044 * S],
        [0.064 * S, 0.0]
    ], 18);
    const gorgetMesh = makeMesh('iron_gorget_collar', gorgetGeo, matIron);
    gorgetMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.022 * S), 0);
    trunk.upperTorsoHost.add(gorgetMesh);
    gorgetGeo.dispose();

    const headMesh = markNamedPart(makeMesh('hob_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.064 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye,
            irisColor: gemHex,
            pupilShape: 'slit',
            highlightStyle: 'single',
            showLash: false,
            showEyelid: true,
            eyelidColor: pal.skin,
            skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });

        const bInner = evalVinylHeadPoint(L.headH, sgn * 8, 9, 0.004 * S);
        const bMid = evalVinylHeadPoint(L.headH, sgn * 22, 13, 0.009 * S);
        const bOuter = evalVinylHeadPoint(L.headH, sgn * 36, 15, 0.005 * S);
        const browGeo = makeTaperedTube([
            [bInner[0], bInner[1] + L.headH * 0.46, bInner[2]],
            [bMid[0], bMid[1] + L.headH * 0.46, bMid[2]],
            [bOuter[0], bOuter[1] + L.headH * 0.46, bOuter[2]]
        ], [0.011 * S, 0.014 * S, 0.008 * S], 8, 8);
        trunk.headPivot.add(makeMesh(`brow_ridge_${sgn > 0 ? 'l' : 'r'}`, browGeo, matSkin, false));
        browGeo.dispose();
    }

    const faceRes = buildHumanoidFacialFeatures(headMesh, trunk.headPivot, {
        skin: matSkin,
        lip: matLip,
        nose: matSkin,
        oralCavity: matCavity,
        teeth: matIvory
    }, {
        headH: L.headH,
        noseStyle: roleProfile.noseStyle,
        mouthStyle: roleProfile.mouthStyle
    });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earBase = evalVinylHeadPoint(L.headH, sgn * 88, -2, -0.012 * S);
        const earPivot = mountPivotAtLocal(`ear_${side}_pivot`, trunk.headPivot, [earBase[0], earBase[1] + L.headH * 0.46, earBase[2]], {
            role: 'ear_twitch', order: 'XYZ', axes: ['z', 'y'],
            limitsDeg: side === 'l' ? { z: [-14, 20], y: [-15, 15] } : { z: [-20, 14], y: [-15, 15] }
        });
        const earGeo = makeLoftSurface(
            [[0, 0, 0], [sgn * 0.055 * S, 0.014 * S, -0.014 * S], [sgn * 0.115 * S, 0.042 * S, -0.036 * S]],
            [
                { t: 0, profile: 'd_trim', scaleX: 0.028 * S, scaleY: 0.016 * S },
                { t: 0.55, profile: 'd_trim', scaleX: 0.022 * S, scaleY: 0.012 * S },
                { t: 1.0, profile: 'circle', scaleX: 0.004 * S, scaleY: 0.004 * S }
            ],
            { tubularSeg: 8, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] }
        );
        earPivot.add(markNamedPart(makeMesh(`hob_ear_${side}`, earGeo, matSkin)));
        earGeo.dispose();
        if (side === 'l') {
            const ringGeo = new THREE.TorusGeometry(0.014 * S, 0.004 * S, 6, 12);
            const earRing = makeMesh('ear_brass_ring_l', ringGeo, matBrass, false);
            earRing.position.set(0.068 * S, 0.005 * S, -0.016 * S);
            earRing.rotation.y = Math.PI * 0.45;
            earPivot.add(earRing);
            ringGeo.dispose();
        }
    }

    if (headgearStyle === 'bare_mohawk') {
        const mohawk = buildStylizedHairstyle(L.headH, 'mohawk', matHair, { hasTail: true, claspMat: matBrass });
        mohawk.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(mohawk.group);
    } else if (headgearStyle === 'iron_kabuto') {
        const underHair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { underHelmet: true });
        underHair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(underHair.group);

        const kabutoCfg = {
            style: 'combat_helm',
            expand: 0.020 * S,
            crownExpand: 0.024 * S,
            wallThick: 0.016 * S,
            faceOpenHalfWDeg: 56,
            faceTopElevDeg: 22,
            chinGuard: false,
            browPeak: 0.024 * S,
            browOverhang: 0.022 * S,
            napeFlare: 0.030 * S
        };
        const kabutoGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, kabutoCfg), 0.14);
        const kabutoMesh = markNamedPart(makeMesh('hob_kabuto_helm', kabutoGeo, matIron));
        kabutoMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(kabutoMesh);
        kabutoGeo.dispose();

        const browAnchor = evalVinylHeadPoint(L.headH, 0, 32, 0.036 * S);
        const crestBoss = makeMesh('kabuto_crest_boss', makeRoundedBox(0.044 * S, 0.044 * S, 0.022 * S, 0.008 * S, 2, 2.4), matBrass);
        crestBoss.position.set(0, browAnchor[1] + L.headH * 0.46, browAnchor[2]);
        trunk.headPivot.add(crestBoss);

        for (const sgn of [-1, 1]) {
            const cGeo = makeTaperedTube([
                [sgn * 0.010 * S, browAnchor[1] + L.headH * 0.46, browAnchor[2] + 0.006 * S],
                [sgn * 0.068 * S, browAnchor[1] + L.headH * 0.46 + 0.062 * S, browAnchor[2] + 0.012 * S],
                [sgn * 0.115 * S, browAnchor[1] + L.headH * 0.46 + 0.125 * S, browAnchor[2] - 0.008 * S]
            ], [0.015 * S, 0.012 * S, 0.003 * S], 10, 8, { profile: 'blade_lock', widthHint: [0, 0, 1] });
            trunk.headPivot.add(makeMesh(`kabuto_crest_${sgn > 0 ? 'l' : 'r'}`, cGeo, matBrass));
            cGeo.dispose();
        }
    } else {
        const warHelmCfg = {
            style: 'dome_helm',
            expand: 0.022 * S,
            crownExpand: 0.026 * S,
            wallThick: 0.018 * S,
            faceOpenHalfWDeg: 52,
            faceTopElevDeg: 20,
            faceBotElevDeg: -14,
            chinGuard: false,
            browPeak: 0.020 * S,
            napeFlare: 0.024 * S
        };
        const warHelmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, warHelmCfg), 0.14);
        const warHelmMesh = markNamedPart(makeMesh('hob_war_helm', warHelmGeo, matIron));
        warHelmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(warHelmMesh);
        warHelmGeo.dispose();

        const visorGeo = makeHelmetVisor(L.headH, { ...warHelmCfg, visorStyle: 'combat_goggle', visorThick: 0.012 * S });
        const visorMesh = markNamedPart(makeMesh('hob_helm_visor', visorGeo, matVisor));
        visorMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(visorMesh);
        visorGeo.dispose();

        for (const sgn of [-1, 1]) {
            const hBase = evalVinylHeadPoint(L.headH, sgn * 48, 42, 0.024 * S);
            const hornGeo = makeTaperedTube([
                [hBase[0], hBase[1] + L.headH * 0.46, hBase[2]],
                [hBase[0] + sgn * 0.055 * S, hBase[1] + L.headH * 0.46 + 0.048 * S, hBase[2] + 0.024 * S],
                [hBase[0] + sgn * 0.088 * S, hBase[1] + L.headH * 0.46 + 0.105 * S, hBase[2] + 0.042 * S]
            ], [0.022 * S, 0.015 * S, 0.004 * S], 10, 8);
            trunk.headPivot.add(makeMesh(`war_helm_horn_${sgn > 0 ? 'l' : 'r'}`, hornGeo, matIvory));
            hornGeo.dispose();
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matSkin, {
            upperLen: L.upperArmLen,
            lowerLen: L.lowerArmLen,
            rTop: 0.064 * S,
            rJoint: 0.052 * S,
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

        const sleeveGeo = makeConformedLimbCuff(arm, {
            segment: 'upper', yStartFrac: 0.08, yEndFrac: 0.62,
            clearance: 0.013 * S, flareTop: 0.008 * S, flareBot: 0.006 * S
        });
        arm.upperAttachFrame.add(makeMesh(`arm_sleeve_${side}`, sleeveGeo, matCloth));
        sleeveGeo.dispose();

        const bracerGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.14, yEndFrac: 0.86,
            clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.008 * S
        });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`bracer_${side}`, bracerGeo, matIron)));
        bracerGeo.dispose();

        const rStud = 0.010 * S;
        const studGeo = new THREE.CylinderGeometry(rStud * 0.5, rStud, 0.016 * S, 6);
        const studMesh = makeMesh(`bracer_stud_${side}`, studGeo, matBrass, false);
        studMesh.position.set(sgn * (0.048 * S + 0.014 * S), -L.lowerArmLen * 0.48, 0.012 * S);
        studMesh.rotation.z = -sgn * Math.PI * 0.5;
        arm.lowerAttachFrame.add(studMesh);
        studGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(
                `pauldron_${side}_pivot`,
                trunk.upperTorsoHost,
                [sgn * (L.shoulderHalfW - 0.016 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0],
                {
                    role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                    limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
                }
            );
            const pW = 0.135 * S * (0.86 + pauldronsTier * 0.12);
            const pH = 0.145 * S;
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, pH, 0.022 * S, 2.7 / Math.max(0.05, pW), 1.4 / Math.max(0.05, pH), { oval: 0.70 }), 0.14);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matIron));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.44);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const trimGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW * 0.92, 0.036 * S, 0.016 * S, 2.6 / Math.max(0.05, pW), 1.0 / Math.max(0.05, pH), { oval: 0.40 }), 0.12);
            const trimMesh = makeMesh(`pauldron_trim_${side}`, trimGeo, matBrass, false);
            trimMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.52);
            trimMesh.position.set(sgn * (pW * 0.50), -0.016 * S, 0);
            pPivot.add(trimMesh);
            trimGeo.dispose();

            if (pauldronsTier >= 3) {
                const spikeGeo = makeLatheProfile([[0, 0], [0.020 * S, 0], [0.013 * S, 0.036 * S], [0, 0.072 * S]], 8);
                const spikeMesh = makeMesh(`pauldron_spike_${side}`, spikeGeo, matBrass);
                spikeMesh.position.set(sgn * (pW * 0.38), 0.050 * S, 0);
                spikeMesh.rotation.z = -sgn * 0.36;
                pPivot.add(spikeMesh);
                spikeGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matCloth, {
            upperLen: L.upperLegLen,
            lowerLen: L.lowerLegLen,
            rTop: 0.072 * S,
            rJoint: 0.058 * S,
            rEnd: 0.050 * S,
            origin: [sgn * L.hipSpreadX, 0, 0],
            isLeg: true,
            profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`,
            lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneeGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.076 * S, 0.072 * S, 0.016 * S, 3.0 / Math.max(0.05, 0.076 * S), 2.2 / Math.max(0.05, 0.072 * S), { oval: 0.72 }), 0.12);
        const kneeMesh = makeMesh(`knee_guard_${side}`, kneeGeo, matIron);
        kneeMesh.position.set(0, -0.015 * S, 0.062 * S);
        leg.lowerAttachFrame.add(kneeMesh);
        kneeGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matIron, hardware: matBrass
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.14 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.66), -(L.torsoD * 0.56 + 0.036 * S)], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [pelvisW * 0.54, 0.02 * S, -0.02 * S], [0.22, 0, -0.18], {
        accepts: ['weapon_melee']
    });
    addSocket('mouth_fx', faceRes?.jawPivot ?? trunk.headPivot, [0, faceRes?.jawPivot ? 0.0 : L.headH * 0.24, 0.19 * S], [0, 0, 0], {
        accepts: ['vfx_breath']
    });

    addAutoCollider(animGroup, { name: 'col_hobgoblin_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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