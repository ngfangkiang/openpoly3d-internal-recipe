// Asset: kappa_river_yokai | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Japanese folklore river yokai in unified vinyl_chibi proportions with turtle carapace, crown water dish (sara), and shrine variants.

export const meta = {
    id: 'kappa_river_yokai',
    name: 'Kappa River Yokai',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.50, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'kappa', 'yokai', 'feudal_japan', 'folklore', 'vinyl_chibi'],
    region: ['japan'],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'river_jade', options: ['river_jade', 'deep_marsh', 'golden_shrine'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.04, min: 0.90, max: 1.22, step: 0.08 },
        shellTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'bare_sara', options: ['bare_sara', 'lily_pad', 'shrine_band'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'River Jade', values: { colorway: 'river_jade', accentColor: '', buildWidth: 1.04, shellTier: 2, headgearStyle: 'bare_sara', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Young Pondling', values: { colorway: 'river_jade', accentColor: '', buildWidth: 0.90, shellTier: 1, headgearStyle: 'bare_sara', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Shrine Guardian', values: { colorway: 'golden_shrine', accentColor: '', buildWidth: 1.22, shellTier: 3, headgearStyle: 'shrine_band', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Moonlit Marsh', values: { colorway: 'deep_marsh', accentColor: '#00E5FF', buildWidth: 1.04, shellTier: 2, headgearStyle: 'shrine_band', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Lily-Pad Wanderer', values: { colorway: 'deep_marsh', accentColor: '#FF9E2C', buildWidth: 0.98, shellTier: 1, headgearStyle: 'lily_pad', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['bamboo_water_gourd', 'feudal_torii_gate', 'wooden_river_bridge', 'spirit_stone_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeCurvedPatch, bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal, makeBonePivot, makeSkinnedTube,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        makeTorsoConformedStrap, buildStylizedEye, buildHumanoidFacialFeatures,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['river_jade', 'deep_marsh', 'golden_shrine'], 'river_jade');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.90, 1.22, 1.04);
    const shellTier = clampInt(options.shellTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['bare_sara', 'lily_pad', 'shrine_band'], 'bare_sara');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, shellTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        river_jade: {
            skin: '#5DA664', shell: '#2E5D3F', shellRim: '#C9B27A', plastron: '#E8D9A8',
            beak: '#E0A83E', hair: '#25352E', cloth: '#B84238', rope: '#C8A66B',
            metal: '#D4A24C', water: '#38C8E0', gourd: '#7FA64B', core: '#00E5FF'
        },
        deep_marsh: {
            skin: '#3F8A82', shell: '#25424E', shellRim: '#8EA69B', plastron: '#D4DFC7',
            beak: '#D6993A', hair: '#1E2A33', cloth: '#3B5C8A', rope: '#B59B6B',
            metal: '#B8C4D0', water: '#46D9C6', gourd: '#5D8C5A', core: '#00E5FF'
        },
        golden_shrine: {
            skin: '#74A653', shell: '#7C322B', shellRim: '#E2B857', plastron: '#F2E5C6',
            beak: '#E8B243', hair: '#2A2624', cloth: '#C93B4B', rope: '#DEC589',
            metal: '#E6B84C', water: '#5AD6F5', gourd: '#B8893E', core: '#FF9E2C'
        }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.river_jade;
    const coreHex = resolveHex(accentColor, pal.core);

    const L = strictLayout({
        S, buildWidth, shellTier,
        headH: 0.42 * S, headRx: 0.22 * S, headRz: 0.205 * S,
        torsoH: 0.43 * S, torsoW: 0.35 * S * buildWidth, torsoD: 0.25 * S,
        hipY: 0.67 * S, torsoLocalY: 0.08 * S, chestLocalY: 0.18 * S, neckLocalY: 0.44 * S,
        shoulderLocalY: 0.36 * S, shoulderHalfW: 0.20 * S * buildWidth,
        upperArmLen: 0.22 * S, lowerArmLen: 0.21 * S,
        hipSpreadX: 0.098 * S * buildWidth, upperLegLen: 0.315 * S, lowerLegLen: 0.315 * S, soleH: 0.042 * S,
        shellW: 0.36 * S * buildWidth, shellH: 0.42 * S, shellDepth: (0.14 + shellTier * 0.015) * S,
        rSara: 0.112 * S
    });

    const matSkin = makeMat('mat_kappa_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02, aoMode: 'warm' });
    const matShell = makeMat('mat_kappa_shell', 'primary_surface', { color: pal.shell, roughness: 0.56, metalness: 0.04, microKind: 'scales' });
    const matShellRim = makeMat('mat_kappa_shell_rim', 'secondary_trim', { color: pal.shellRim, roughness: 0.66, metalness: 0.03, microKind: 'horn_bone' });
    const matPlastron = makeMat('mat_kappa_plastron', 'secondary_trim', { color: pal.plastron, roughness: 0.70, metalness: 0.02, microKind: 'horn_bone' });
    const matBeak = makeMat('mat_kappa_beak', 'secondary_trim', { color: pal.beak, roughness: 0.42, metalness: 0.04 });
    const matHair = makeMat('mat_kappa_hair', 'primary_surface', { color: pal.hair, roughness: 0.48, metalness: 0.04, aoBottom: 0.72 });
    const matCloth = makeMat('mat_kappa_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.85, metalness: 0.02, microKind: 'cloth_fold' });
    const matRope = makeMat('mat_kappa_rope', 'wood_natural', { color: pal.rope, roughness: 0.88, metalness: 0.02, microKind: 'woven_basket' });
    const matMetal = makeMat('mat_kappa_metal', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matGourd = makeMat('mat_kappa_gourd', 'wood_natural', { color: pal.gourd, roughness: 0.58, metalness: 0.03, microKind: 'cork' });
    const matBlush = makeMat('mat_kappa_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.48, metalness: 0.01 });
    const matPaper = makeMat('mat_kappa_shide', 'cloth_accent', { color: '#FFF6E5', roughness: 0.88, metalness: 0.01 });
    const matWater = makeMat('mat_kappa_water', 'glass_clear', {
        color: pal.water, roughness: 0.10, metalness: 0.14,
        emissive: coreHex, emissiveIntensity: nightMode ? 0.65 : 0.12,
        dayEmissive: pal.water, dayEmissiveIntensity: 0.12, nightEmissive: coreHex, nightEmissiveIntensity: 0.65, nightUseAccent: true
    });
    const matCore = makeMat('mat_kappa_core', 'emissive_core', {
        color: coreHex, roughness: 0.12, metalness: 0.10,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.35 : 0.25,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.25, nightEmissive: coreHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const saraDecalMat = makeCanvasDecal('decal_kappa_sara', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.strokeStyle = 'rgba(230, 252, 255, 0.85)';
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.36, 0, Math.PI * 2);
        ctx.stroke();
        ctx.lineWidth = w * 0.022;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.21, 0.4, Math.PI * 1.75);
        ctx.stroke();
        ctx.fillStyle = 'rgba(255, 255, 255, 0.92)';
        ctx.beginPath();
        ctx.arc(cx - w * 0.12, cy - h * 0.12, w * 0.055, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(cx + w * 0.14, cy + h * 0.09, w * 0.032, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.14, metalness: 0.08, dayEmissive: pal.water, dayEmissiveIntensity: 0.15, nightEmissive: coreHex, nightEmissiveIntensity: 0.55, nightUseAccent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.river_jade;
        const cHex = rHex(applied.accentColor, p.core);
        if (matByName.mat_kappa_skin) matByName.mat_kappa_skin.color.set(p.skin);
        if (matByName.mat_kappa_shell) matByName.mat_kappa_shell.color.set(p.shell);
        if (matByName.mat_kappa_shell_rim) matByName.mat_kappa_shell_rim.color.set(p.shellRim);
        if (matByName.mat_kappa_plastron) matByName.mat_kappa_plastron.color.set(p.plastron);
        if (matByName.mat_kappa_beak) matByName.mat_kappa_beak.color.set(p.beak);
        if (matByName.mat_kappa_hair) matByName.mat_kappa_hair.color.set(p.hair);
        if (matByName.mat_kappa_cloth) matByName.mat_kappa_cloth.color.set(p.cloth);
        if (matByName.mat_kappa_rope) matByName.mat_kappa_rope.color.set(p.rope);
        if (matByName.mat_kappa_metal) matByName.mat_kappa_metal.color.set(p.metal);
        if (matByName.mat_kappa_gourd) matByName.mat_kappa_gourd.color.set(p.gourd);
        if (matByName.mat_kappa_water) {
            matByName.mat_kappa_water.color.set(p.water);
            setDayEmissive(matByName.mat_kappa_water, p.water, 0.12);
            setNightEmissive(matByName.mat_kappa_water, cHex, 0.65);
        }
        if (matByName.mat_kappa_core) {
            matByName.mat_kappa_core.color.set(cHex);
            setDayEmissive(matByName.mat_kappa_core, cHex, 0.25);
            setNightEmissive(matByName.mat_kappa_core, cHex, 1.35);
        }
        if (matByName.decal_kappa_sara) {
            setDayEmissive(matByName.decal_kappa_sara, p.water, 0.15);
            setNightEmissive(matByName.decal_kappa_sara, cHex, 0.55);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    // --- Pelvis & Torso ---
    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, Math.max(hipSlice.rz * 2, 0.21 * S), 0.044 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matCloth);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matSkin));
    trunk.torsoPivot.add(torsoMesh);

    // Front turtle plastron + horizontal scute ribs
    const plastronGeo = makeConformedGarmentShell(torsoSpec, 0.04 * S, L.torsoH * 0.90, {
        isArmorPlate: true, clearance: 0.008 * S, thickness: 0.014 * S, openFrontDeg: 0
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_plastron', plastronGeo, matPlastron)));
    plastronGeo.dispose();

    for (let i = 0; i < 3; i++) {
        const ribY = (0.16 + i * 0.085) * S;
        const ribGeo = makeConformedGarmentShell(torsoSpec, ribY - 0.009 * S, ribY + 0.009 * S, {
            isTrimBand: true, thickness: 0.009 * S
        });
        trunk.torsoPivot.add(makeMesh(`plastron_rib_${i}`, ribGeo, matShellRim));
        ribGeo.dispose();
    }

    // Woven waist obi sash & glowing spirit magatama core
    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.05 * S, 0.135 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_belt', beltGeo, matRope)));
    beltGeo.dispose();

    const knotPos = torsoSpec.evalOuterSurfaceAt(0.092 * S, 0, 0.006 * S);
    const beltKnot = makeMesh('char_belt_knot', makeRoundedBox(0.064 * S, 0.052 * S, 0.032 * S, 0.014 * S, 2, 2.5), matCloth);
    beltKnot.position.set(knotPos[0], knotPos[1], knotPos[2]);
    trunk.torsoPivot.add(beltKnot);

    const corePivot = mountPivotAtLocal('core_pivot', trunk.torsoPivot, [knotPos[0], knotPos[1], knotPos[2] + 0.018 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-180, 180] }
    });
    const coreGeo = makeLatheProfile([[0, -0.022 * S], [0.017 * S, -0.008 * S], [0.021 * S, 0.006 * S], [0.012 * S, 0.022 * S], [0, 0.026 * S]], 12);
    const coreMesh = markNamedPart(makeMesh('spirit_magatama_core', coreGeo, matCore, false));
    corePivot.add(coreMesh);
    coreGeo.dispose();

    // --- Hero Back Focal Anchor: Turtle Carapace Shell ---
    const shellHostY = trunk.toUpperTorsoY(L.torsoH * 0.50);
    const shellBaseZ = -(L.torsoD * 0.44);
    const shellGroup = new THREE.Group();
    shellGroup.name = 'kappa_carapace_group';
    shellGroup.position.set(0, shellHostY, shellBaseZ);
    trunk.upperTorsoHost.add(shellGroup);

    const rimPts = [];
    for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        rimPts.push([Math.cos(a) * L.shellW * 0.54, Math.sin(a) * L.shellH * 0.52]);
    }
    const shellRimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(rimPts, 0.048 * S, 0.018 * S, { axis: 'z', bevelSegments: 2 }), 0.10);
    const shellRim = markNamedPart(makeMesh('shell_rim', shellRimGeo, matShellRim));
    shellRim.position.set(0, 0, -0.028 * S);
    shellGroup.add(shellRim);
    shellRimGeo.dispose();

    const domeGeo = makeLatheProfile([
        [0, 0], [L.shellW * 0.50, 0.006 * S], [L.shellW * 0.48, L.shellDepth * 0.34],
        [L.shellW * 0.37, L.shellDepth * 0.72], [L.shellW * 0.20, L.shellDepth * 0.94], [0, L.shellDepth]
    ], 18, [1.0, 1.0, L.shellH / Math.max(0.1, L.shellW)]);
    const shellDome = markNamedPart(makeMesh('shell_dome', domeGeo, matShell));
    shellDome.rotation.x = -Math.PI * 0.5;
    shellDome.position.set(0, 0, -0.024 * S);
    shellGroup.add(shellDome);
    domeGeo.dispose();

    const makeHexPts = (r) => Array.from({ length: 6 }, (_, k) => {
        const ang = (k / 6) * Math.PI * 2 + Math.PI / 6;
        return [Math.cos(ang) * r, Math.sin(ang) * r];
    });
    const centerScuteGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeHexPts(0.068 * S * buildWidth), 0.022 * S, 0.008 * S, { axis: 'z', bevelSegments: 2 }), 0.14);
    const centerScute = makeMesh('shell_scute_center', centerScuteGeo, matShell);
    centerScute.position.set(0, 0, -(L.shellDepth + 0.018 * S));
    shellGroup.add(centerScute);
    centerScuteGeo.dispose();

    const ringScuteGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeHexPts(0.052 * S * buildWidth), 0.020 * S, 0.007 * S, { axis: 'z', bevelSegments: 2 }), 0.12);
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
        const sx = Math.cos(ang) * L.shellW * 0.29;
        const sy = Math.sin(ang) * L.shellH * 0.28;
        const scute = makeMesh(`shell_scute_${i}`, ringScuteGeo, matShell);
        scute.position.set(sx, sy, -(L.shellDepth * 0.76 + 0.016 * S));
        scute.rotation.set(-Math.sin(ang) * 0.42, Math.cos(ang) * 0.42, 0);
        shellGroup.add(scute);
    }
    ringScuteGeo.dispose();

    // Shell Tier 2+: diagonal harness strap + brass rim bosses
    if (shellTier >= 2) {
        const strapGeo = makeTorsoConformedStrap(
            torsoSpec,
            [-L.shoulderHalfW * 0.62, L.torsoH * 0.92, -0.02 * S],
            [L.torsoW * 0.46, 0.12 * S, 0.02 * S],
            { mode: 'cross_chest', clearance: 0.016 * S, strapWidth: 0.036 * S, strapThick: 0.011 * S, inBackMountSpace: false }
        );
        trunk.torsoPivot.add(markNamedPart(makeMesh('shell_harness_strap', strapGeo, matCloth)));
        strapGeo.dispose();

        const bossGeo = new THREE.SphereGeometry(0.015 * S, 8, 6);
        for (let i = 0; i < 6; i++) {
            const ang = (i / 6) * Math.PI * 2;
            const boss = makeMesh(`shell_boss_${i}`, bossGeo, matMetal, false);
            boss.position.set(Math.cos(ang) * L.shellW * 0.49, Math.sin(ang) * L.shellH * 0.47, -0.044 * S);
            shellGroup.add(boss);
        }
        bossGeo.dispose();
    }

    // Shell Tier 3: sacred shimenawa rope wreath + zigzag paper shide talismans
    if (shellTier >= 3) {
        const ropePts = [];
        for (let i = 0; i <= 16; i++) {
            const a = (i / 16) * Math.PI * 2;
            ropePts.push([Math.cos(a) * L.shellW * 0.53, Math.sin(a) * L.shellH * 0.51, -0.056 * S]);
        }
        const ropeGeo = makeTaperedTube(ropePts, 0.018 * S, 24, 8, { closed: true });
        shellGroup.add(markNamedPart(makeMesh('shell_shimenawa_rope', ropeGeo, matRope)));
        ropeGeo.dispose();

        const shidePts = [[-0.016 * S, 0], [0.016 * S, 0], [0.008 * S, -0.035 * S], [0.022 * S, -0.042 * S], [-0.006 * S, -0.092 * S], [-0.022 * S, -0.062 * S], [-0.008 * S, -0.042 * S]];
        const shideGeo = makeBeveledExtrude(shidePts, 0.005 * S, 0.0015 * S, { axis: 'z', bevelSegments: 1 });
        for (const [idx, sgn] of [-1, 1].entries()) {
            const shide = makeMesh(`shell_shide_${idx}`, shideGeo, matPaper, false);
            shide.position.set(sgn * L.shellW * 0.34, -L.shellH * 0.36, -0.064 * S);
            shide.rotation.set(0.14, 0, sgn * 0.16);
            shellGroup.add(shide);
        }
        shideGeo.dispose();
    }

    // --- Hero Asymmetry: Left-Hip Bamboo Water Gourd ---
    const gourdGroup = new THREE.Group();
    gourdGroup.name = 'hip_gourd_l';
    const gourdAnchor = torsoSpec.evalOuterSurfaceAt(0.08 * S, Math.PI * 0.54, 0.028 * S);
    gourdGroup.position.set(gourdAnchor[0], gourdAnchor[1] - 0.04 * S, gourdAnchor[2] - 0.01 * S);
    gourdGroup.rotation.set(0.14, 0.22, -0.26);
    trunk.hipsPivot.add(gourdGroup);

    const gourdGeo = makeLatheProfile([
        [0, -0.075 * S], [0.036 * S, -0.065 * S], [0.048 * S, -0.035 * S],
        [0.024 * S, 0.008 * S], [0.034 * S, 0.038 * S], [0.018 * S, 0.068 * S], [0, 0.072 * S]
    ], 14);
    gourdGroup.add(markNamedPart(makeMesh('hip_gourd_body', gourdGeo, matGourd)));
    gourdGeo.dispose();

    const corkGeo = makeLatheProfile([[0, 0.068 * S], [0.016 * S, 0.070 * S], [0.019 * S, 0.092 * S], [0, 0.095 * S]], 10);
    gourdGroup.add(makeMesh('hip_gourd_cork', corkGeo, matRope, false));
    corkGeo.dispose();

    const gourdCordGeo = new THREE.TorusGeometry(0.027 * S, 0.006 * S, 6, 14);
    const gourdCord = makeMesh('hip_gourd_cord', gourdCordGeo, matCloth, false);
    gourdCord.rotation.x = Math.PI * 0.5;
    gourdCord.position.set(0, 0.008 * S, 0);
    gourdGroup.add(gourdCord);
    gourdCordGeo.dispose();

    // --- Skinned Stubby Turtle Tail (Pure Bone -> Bone under hipsPivot) ---
    const tailPivot = makeBonePivot('tail_pivot', trunk.hipsPivot, [0, 0.03 * S, -(L.torsoD * 0.44)], {
        role: 'tail_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-20, 25], y: [-30, 30] }
    });
    makeSkinnedTube('kappa_tail', [
        [0, 0, 0.025 * S], [0, -0.01 * S, -0.045 * S], [0, 0.012 * S, -0.115 * S], [0, 0.032 * S, -0.165 * S]
    ], [0.042 * S, 0.034 * S, 0.020 * S, 0.008 * S], matSkin, {
        boneCount: 2, bonePrefix: 'tail', parent: tailPivot, tubularSeg: 10, radialSeg: 10
    });

    // --- Neck & Vinyl Head ---
    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.064 * S, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const headCenterY = L.headH * 0.46;
    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, headCenterY, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.072 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: pal.beak, pupilShape: 'round', highlightStyle: 'anime_dual',
            showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 23, elevationDeg: -3, normalOffset: -rEye * 0.22 });

        const blushGeo = new THREE.SphereGeometry(0.026 * S, 10, 8);
        blushGeo.scale(1.25, 0.68, 0.42);
        const blushMesh = makeMesh(`cheek_blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        snapToSurface(blushMesh, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 31, elevationDeg: -14, normalOffset: -0.004 * S });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: 'none', mouthStyle: roleProfile.mouthStyle === 'none' ? 'stoic_line' : 'stoic_line'
    });

    // Sculpted Turtle Beak (Upper + Lower)
    const beakUpPt = evalVinylHeadPoint(L.headH, 0, -13, -0.012 * S);
    const beakUpGeo = makeLatheProfile([
        [0, 0], [0.044 * S, 0.008 * S], [0.036 * S, 0.032 * S], [0.018 * S, 0.056 * S], [0, 0.062 * S]
    ], 14, [1.28, 1.0, 0.62]);
    const beakUpper = markNamedPart(makeMesh('kappa_beak_upper', beakUpGeo, matBeak));
    beakUpper.rotation.x = Math.PI * 0.5 + 0.16;
    beakUpper.position.set(beakUpPt[0], headCenterY + beakUpPt[1], beakUpPt[2]);
    trunk.headPivot.add(beakUpper);
    beakUpGeo.dispose();

    const beakLowPt = evalVinylHeadPoint(L.headH, 0, -20, -0.012 * S);
    const beakLowGeo = makeLatheProfile([
        [0, 0], [0.036 * S, 0.006 * S], [0.026 * S, 0.028 * S], [0, 0.044 * S]
    ], 12, [1.18, 1.0, 0.50]);
    const beakLower = makeMesh('kappa_beak_lower', beakLowGeo, matBeak);
    beakLower.rotation.x = Math.PI * 0.5 + 0.34;
    beakLower.position.set(beakLowPt[0], headCenterY + beakLowPt[1], beakLowPt[2]);
    trunk.headPivot.add(beakLower);
    beakLowGeo.dispose();

    // --- Iconic Crown Water Dish (Sara) ---
    const saraY = headCenterY + L.headH * 0.445;
    const saraRimGeo = makeLatheProfile([
        [0, -0.018 * S], [L.rSara * 0.86, -0.016 * S], [L.rSara * 1.06, 0.004 * S],
        [L.rSara * 1.02, 0.024 * S], [L.rSara * 0.84, 0.022 * S], [L.rSara * 0.78, 0.004 * S], [0, 0.002 * S]
    ], 20);
    const saraRim = markNamedPart(makeMesh('head_sara_rim', saraRimGeo, matPlastron));
    saraRim.position.set(0, saraY, -0.008 * S);
    trunk.headPivot.add(saraRim);
    saraRimGeo.dispose();

    const saraWaterGeo = makeLatheProfile([
        [0, 0.002 * S], [L.rSara * 0.82, 0.004 * S], [L.rSara * 0.80, 0.016 * S], [0, 0.018 * S]
    ], 18);
    const saraWater = markNamedPart(makeMesh('head_sara_water', saraWaterGeo, matWater, false));
    saraWater.position.set(0, saraY, -0.008 * S);
    trunk.headPivot.add(saraWater);
    saraWaterGeo.dispose();

    mountSurfaceDecal('sara_ripple_decal', saraWater, saraDecalMat, [L.rSara * 1.44, L.rSara * 1.44], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: trunk.headPivot
    });

    // --- Encircling Bobbed River-Kelp Hair Fringe (Clears Face & Sara Dish) ---
    const lockCount = 12;
    for (let i = 0; i < lockCount; i++) {
        const rawAz = (i / lockCount) * 360;
        const az = rawAz > 180 ? rawAz - 360 : rawAz;
        const absAz = Math.abs(az);
        const isFront = absAz <= 48;
        const startEl = isFront ? 58 : 54;
        const midEl = isFront ? 50 : (absAz < 110 ? 28 : 16);
        const endEl = isFront ? 44 : (absAz < 110 ? 10 : -8);
        const jitter = (rand() - 0.5) * 4.0;

        const p0 = evalVinylHeadPoint(L.headH, az + jitter, startEl, -0.006 * S);
        const p1 = evalVinylHeadPoint(L.headH, az + jitter * 1.2, midEl, 0.014 * S);
        const p2 = evalVinylHeadPoint(L.headH, az + jitter * 1.4, endEl, 0.022 * S);
        const pts = [
            [p0[0], headCenterY + p0[1], p0[2]],
            [p1[0], headCenterY + p1[1], p1[2]],
            [p2[0], headCenterY + p2[1], p2[2]]
        ];
        const rLock = (isFront ? 0.022 : 0.028) * S;
        const lockGeo = makeTaperedTube(pts, [rLock * 0.72, rLock, rLock * 0.28], 8, 6, {
            profile: 'blade_lock', aspect: 1.4, widthHint: [1, 0, 0]
        });
        trunk.headPivot.add(makeMesh(`kappa_hair_lock_${i}`, lockGeo, matHair));
        lockGeo.dispose();
    }

    // --- Headgear Variants ---
    if (headgearStyle === 'lily_pad') {
        const padPts = [];
        for (let i = 0; i <= 18; i++) {
            const a = 0.28 + (i / 18) * (Math.PI * 2 - 0.56);
            const r = (0.22 + Math.sin(a * 3) * 0.012) * S;
            padPts.push([Math.cos(a) * r, Math.sin(a) * r]);
        }
        padPts.push([0, 0]);
        const padGeo = makeBeveledExtrude(padPts, 0.014 * S, 0.005 * S, { axis: 'y', bevelSegments: 2 });
        const lilyPad = markNamedPart(makeMesh('head_lily_pad_hat', padGeo, matGourd));
        lilyPad.position.set(0.018 * S, saraY + 0.026 * S, -0.010 * S);
        lilyPad.rotation.set(-0.08, 0.35, -0.14);
        trunk.headPivot.add(lilyPad);
        padGeo.dispose();

        const dewGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
        const dew = makeMesh('lily_pad_dew', dewGeo, matWater, false);
        dew.position.set(-0.04 * S, 0.020 * S, 0.05 * S);
        lilyPad.add(dew);
        dewGeo.dispose();
    } else if (headgearStyle === 'shrine_band') {
        const bandPts = [];
        for (let i = 0; i <= 20; i++) {
            const az = (i / 20) * 360 - 180;
            const pt = evalVinylHeadPoint(L.headH, az, 36, 0.016 * S);
            bandPts.push([pt[0], headCenterY + pt[1], pt[2]]);
        }
        const bandGeo = makeTaperedTube(bandPts, 0.014 * S, 24, 8, { closed: true });
        trunk.headPivot.add(markNamedPart(makeMesh('head_shrine_band', bandGeo, matCloth)));
        bandGeo.dispose();

        const crestPt = evalVinylHeadPoint(L.headH, 0, 38, 0.024 * S);
        const crestGeo = makeRoundedBox(0.048 * S, 0.040 * S, 0.018 * S, 0.008 * S, 2, 2.4);
        const crest = makeMesh('head_shrine_crest', crestGeo, matMetal);
        crest.position.set(crestPt[0], headCenterY + crestPt[1], crestPt[2]);
        trunk.headPivot.add(crest);
        crestGeo.dispose();
    }

    // --- Arms, Wrist Wraps, Webbed Vinyl Mitten Hands & Optional Pauldrons ---
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matSkin, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.056 * S, rJoint: 0.047 * S, rEnd: 0.041 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        arm.lowerAttachFrame.add(makeMesh(`wrist_wrap_${side}`, makeConformedLimbCuff(arm, {
            yStartFrac: 0.42, yEndFrac: 0.88, clearance: 0.013 * S, flareTop: 0.008 * S, flareBot: 0.005 * S
        }), matRope));

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        const webGeo = makeRoundedBox(0.036 * S, 0.028 * S, 0.010 * S, 0.004 * S, 2, 2.2);
        const webFin = makeMesh(`hand_web_${side}`, webGeo, matShellRim, false);
        webFin.position.set(mitten.gripLocalPos[0] - sgn * 0.014 * S, mitten.gripLocalPos[1] + 0.006 * S, mitten.gripLocalPos[2] + 0.012 * S);
        mitten.host.add(webFin);
        webGeo.dispose();

        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (shellTier >= 3) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.032 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 40] } : { z: [-40, 10] }
            });
            const pW = 0.125 * S;
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.13 * S, 0.022 * S, 2.6 / pW, 1.4 / (0.13 * S), { oval: 0.76 }), 0.12);
            const pMesh = makeMesh(`pauldron_${side}`, pGeo, matShell);
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.020 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();
        }
    }

    // --- Legs, Shin Wraps & Woven River Sandals ---
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matSkin, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        leg.lowerAttachFrame.add(makeMesh(`shin_wrap_${side}`, makeConformedLimbCuff(leg, {
            yStartFrac: 0.28, yEndFrac: 0.78, clearance: 0.013 * S, flareTop: 0.008 * S, flareBot: 0.006 * S
        }), matCloth));

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matRope, sole: matShell, hardware: matMetal
        }, { leg, soleH: L.soleH, scale: S });
    }

    // --- Standard & Role Sockets + Capsule Collider ---
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.56), -(L.torsoD * 0.44 + L.shellDepth + 0.03 * S)], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier: shellTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD + L.shellDepth }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [gourdAnchor[0], gourdAnchor[1], gourdAnchor[2]], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tome']
    });
    addAutoCollider(animGroup, { name: 'col_kappa_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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