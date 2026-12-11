// Asset: feudal_samurai_warrior | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl Chibi Samurai Warrior with layered O-Yoroi lacquer armor, Kabuto crests, Sode pauldrons & Biped IK rig

export const meta = {
    id: 'feudal_samurai_warrior',
    name: 'Feudal Samurai Warrior',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.50, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'samurai', 'warrior', 'feudal_japan', 'armor', 'vinyl_chibi'],
    region: ['east_asia', 'japan'],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_shogun', options: ['crimson_shogun', 'obsidian_ronin', 'jade_daimyo'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.06, min: 0.90, max: 1.22, step: 0.08 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'kabuto_crescent', options: ['kabuto_crescent', 'kabuto_oni', 'topknot_bare'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson Shogun', values: { colorway: 'crimson_shogun', accentColor: '', buildWidth: 1.06, pauldronsTier: 2, headgearStyle: 'kabuto_crescent', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Agile Ronin', values: { colorway: 'obsidian_ronin', accentColor: '', buildWidth: 0.90, pauldronsTier: 1, headgearStyle: 'topknot_bare', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Oni Warlord', values: { colorway: 'crimson_shogun', accentColor: '', buildWidth: 1.22, pauldronsTier: 3, headgearStyle: 'kabuto_oni', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Demon Blade', values: { colorway: 'obsidian_ronin', accentColor: '#FF3B6B', buildWidth: 1.06, pauldronsTier: 2, headgearStyle: 'kabuto_oni', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Jade Daimyo', values: { colorway: 'jade_daimyo', accentColor: '#FF9E2C', buildWidth: 0.98, pauldronsTier: 3, headgearStyle: 'topknot_bare', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['samurai_katana_blade', 'samurai_sashimono_banner', 'feudal_torii_gate', 'wooden_armor_stand'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube, makeCurvedPatch,
        bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint, makeHelmetShell,
        mountPivotAtLocal, makeCanvasDecal, mountSurfaceDecal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_shogun', 'obsidian_ronin', 'jade_daimyo'], 'crimson_shogun');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.90, 1.22, 1.06);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['kabuto_crescent', 'kabuto_oni', 'topknot_bare'], 'kabuto_crescent');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        crimson_shogun: {
            lacquer: '#A8242C', cloth: '#252C3D', obi: '#E6D5B8', leather: '#4D3222',
            brass: '#D9A441', iron: '#353B45', skin: '#F3C4A6', hair: '#242832',
            cord: '#C93B4B', gem: '#FF9E2C', iris: '#4A2C22'
        },
        obsidian_ronin: {
            lacquer: '#2B303A', cloth: '#454E5E', obi: '#B82E3A', leather: '#3F2B1E',
            brass: '#B8C4D0', iron: '#252A33', skin: '#F0C0A2', hair: '#1E222B',
            cord: '#C93B4B', gem: '#FF3B6B', iris: '#2E3B4E'
        },
        jade_daimyo: {
            lacquer: '#2D6E5E', cloth: '#282E38', obi: '#D98C3B', leather: '#4A3626',
            brass: '#D4A24C', iron: '#383E46', skin: '#F4C6A8', hair: '#262A34',
            cord: '#D98C3B', gem: '#00E5FF', iris: '#2B5948'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.crimson_shogun;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.44 * S,
        torsoW: 0.35 * S * buildWidth,
        torsoD: 0.245 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S,
        shoulderHalfW: 0.20 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.096 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.044 * S,
        hasKabuto: headgearStyle !== 'topknot_bare' ? 1 : 0
    });

    const matSkin = makeMat('mat_samurai_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_samurai_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.50, metalness: 0.0 });
    const matCloth = makeMat('mat_samurai_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matObi = makeMat('mat_samurai_obi', 'cloth_accent', { color: pal.obi, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matCord = makeMat('mat_samurai_cord', 'cloth_accent', { color: pal.cord, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_samurai_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matLacquer = makeMat('mat_samurai_lacquer', 'primary_surface', {
        color: pal.lacquer, roughness: 0.34, metalness: 0.18, hdrMetalness: 0.30, hdrClearcoat: 0.65, hdrClearcoatRoughness: 0.18
    });
    const matBrass = makeMat('mat_samurai_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35
    });
    const matIron = makeMat('mat_samurai_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.85
    });
    const matHair = makeMat('mat_samurai_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matGem = makeMat('mat_samurai_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.10,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.4 : 0.22,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.4,
        nightUseAccent: true
    });

    const matMonDecal = makeCanvasDecal('decal_samurai_mon', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.44;
        ctx.fillStyle = pal.lacquer;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.065;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = pal.brass;
        for (let i = 0; i < 3; i++) {
            const ang = (i * Math.PI * 2) / 3 - Math.PI * 0.5;
            const px = cx + Math.cos(ang) * rOuter * 0.34;
            const py = cy + Math.sin(ang) * rOuter * 0.34;
            ctx.beginPath();
            ctx.arc(px, py, rOuter * 0.20, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.fillStyle = pal.lacquer;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.14, 0, Math.PI * 2);
        ctx.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_shogun;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_samurai_lacquer) matByName.mat_samurai_lacquer.color.set(p.lacquer);
        if (matByName.mat_samurai_cloth) matByName.mat_samurai_cloth.color.set(p.cloth);
        if (matByName.mat_samurai_obi) matByName.mat_samurai_obi.color.set(p.obi);
        if (matByName.mat_samurai_cord) matByName.mat_samurai_cord.color.set(p.cord);
        if (matByName.mat_samurai_leather) matByName.mat_samurai_leather.color.set(p.leather);
        if (matByName.mat_samurai_brass) matByName.mat_samurai_brass.color.set(p.brass);
        if (matByName.mat_samurai_iron) matByName.mat_samurai_iron.color.set(p.iron);
        if (matByName.mat_samurai_skin) matByName.mat_samurai_skin.color.set(p.skin);
        if (matByName.mat_samurai_hair) matByName.mat_samurai_hair.color.set(p.hair);
        if (matByName.mat_samurai_gem) {
            matByName.mat_samurai_gem.color.set(g);
            setDayEmissive(matByName.mat_samurai_gem, g, 0.22);
            setNightEmissive(matByName.mat_samurai_gem, g, 1.4);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    // ---- Pelvis & Kusazuri Waist Armor Tassets ----
    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.070 * S * 1.32);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.21 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, pelvisD, 0.044 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matCloth);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const kusazuriH = 0.175 * S;
    const kusazuriSpecs = [
        { name: 'kusazuri_front', w: pelvisW * 0.68, pos: [0, -0.025 * S, pelvisD * 0.5 + 0.018 * S], rot: [0.14, 0, 0] },
        { name: 'kusazuri_back', w: pelvisW * 0.72, pos: [0, -0.025 * S, -(pelvisD * 0.5 + 0.018 * S)], rot: [-0.14, Math.PI, 0] },
        { name: 'kusazuri_l', w: pelvisD * 0.76, pos: [pelvisW * 0.5 + 0.016 * S, -0.020 * S, 0], rot: [0.16, Math.PI * 0.5, 0] },
        { name: 'kusazuri_r', w: pelvisD * 0.76, pos: [-(pelvisW * 0.5 + 0.016 * S), -0.020 * S, 0], rot: [0.16, -Math.PI * 0.5, 0] }
    ];
    for (const ks of kusazuriSpecs) {
        const kGeo = bakeConvexEdgeHighlight(makeCurvedPatch(ks.w, kusazuriH, 0.016 * S, 1.8 / Math.max(0.08, ks.w), 0.35 / kusazuriH, { oval: 0.18 }), 0.10);
        const kMesh = makeMesh(ks.name, kGeo, matLacquer);
        kMesh.position.set(ks.pos[0], ks.pos[1], ks.pos[2]);
        kMesh.rotation.set(ks.rot[0], ks.rot[1], ks.rot[2]);
        trunk.hipsPivot.add(kMesh);
        kGeo.dispose();

        const trimGeo = makeRoundedBox(ks.w * 0.92, 0.022 * S, 0.022 * S, 0.006 * S, 2, 2.4);
        const trimMesh = makeMesh(`${ks.name}_trim`, trimGeo, matBrass);
        trimMesh.position.set(0, -kusazuriH * 0.36, 0.006 * S);
        kMesh.add(trimMesh);
        trimGeo.dispose();
    }

    // ---- Torso, O-Yoroi Do Cuirass & Obi Sash ----
    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matCloth));
    trunk.torsoPivot.add(torsoMesh);

    const doGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.24, L.torsoH * 0.94, {
        isArmorPlate: true, clearance: 0.012 * S, thickness: 0.020 * S, hemFlare: 0.008 * S
    });
    const doCuirass = markNamedPart(makeMesh('samurai_do_cuirass', doGeo, matLacquer));
    doCuirass.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(doCuirass);
    doGeo.dispose();

    const ribHeights = [L.torsoH * 0.44, L.torsoH * 0.64, L.torsoH * 0.84];
    for (const [idx, rY] of ribHeights.entries()) {
        const ribGeo = makeConformedGarmentShell(torsoSpec, rY - 0.012 * S, rY + 0.012 * S, {
            isTrimBand: true, thickness: 0.010 * S
        });
        const ribMat = idx === 1 ? matIron : matBrass;
        const ribMesh = markNamedPart(makeMesh(`do_lamellar_rib_${idx + 1}`, ribGeo, ribMat));
        ribMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
        trunk.upperTorsoHost.add(ribMesh);
        ribGeo.dispose();
    }

    const obiGeo = makeConformedGarmentShell(torsoSpec, 0.035 * S, 0.145 * S, { overOuterGarment: true, thickness: 0.018 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('samurai_obi_sash', obiGeo, matObi)));
    obiGeo.dispose();

    const obiFrontPos = torsoSpec.evalOuterSurfaceAt(0.09 * S, 0, 0.006 * S);
    const obiKnotGeo = makeRoundedBox(0.072 * S, 0.056 * S, 0.032 * S, 0.012 * S, 2, 2.5);
    const obiKnotFront = makeMesh('obi_knot_front', obiKnotGeo, matCord);
    obiKnotFront.position.set(obiFrontPos[0], obiFrontPos[1], obiFrontPos[2]);
    trunk.torsoPivot.add(obiKnotFront);
    obiKnotGeo.dispose();

    // ---- Chest Clan Mon Medallion, Decal & Core Pivot ----
    const chestMonPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0, 0.008 * S);
    const rMon = 0.040 * S;
    const monBezelGeo = makeLatheProfile([
        [0, -0.008 * S], [rMon * 1.12, -0.008 * S], [rMon * 1.16, 0.004 * S],
        [rMon * 1.02, 0.014 * S], [0, 0.014 * S]
    ], 16);
    monBezelGeo.rotateX(Math.PI * 0.5);
    const monBezel = makeMesh('chest_mon_bezel', monBezelGeo, matBrass);
    monBezel.position.set(chestMonPos[0], trunk.toUpperTorsoY(chestMonPos[1]), chestMonPos[2]);
    trunk.upperTorsoHost.add(monBezel);
    monBezelGeo.dispose();

    mountSurfaceDecal('samurai_chest_mon_decal', monBezel, matMonDecal, [rMon * 1.82, rMon * 1.82], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: trunk.upperTorsoHost
    });

    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [chestMonPos[0], trunk.toUpperTorsoY(chestMonPos[1]), chestMonPos[2] + 0.016 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-180, 180] }
    });
    const rGem = 0.014 * S;
    const gemGeo = makeRoundedBox(rGem * 1.6, rGem * 1.6, rGem * 1.2, rGem * 0.45, 2, 2.4);
    const gemMesh = makeMesh('chest_spirit_gem', gemGeo, matGem, false);
    gemMesh.rotation.z = Math.PI * 0.25;
    corePivot.add(gemMesh);
    gemGeo.dispose();

    // ---- Hero Asymmetry: Diagonal Leather Strap, Right Hip Inro Case & Left Sheath Loop ----
    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 0.48, 0.010 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.10 * S, -1.15, 0.010 * S);
    const diagStrapGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', inBackMountSpace: false, clearance: 0.014 * S, strapWidth: 0.032 * S, strapThick: 0.010 * S
    });
    const diagStrap = makeMesh('samurai_bandolier_strap', diagStrapGeo, matLeather);
    diagStrap.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(diagStrap);
    diagStrapGeo.dispose();

    const inroPos = torsoSpec.evalOuterSurfaceAt(0.075 * S, -Math.PI * 0.52, 0.014 * S);
    const inroGeo = makeRoundedBox(0.038 * S, 0.072 * S, 0.056 * S, 0.012 * S, 2, 2.4);
    const inroMesh = makeMesh('hip_inro_case_r', inroGeo, matLacquer);
    inroMesh.position.set(inroPos[0], inroPos[1], inroPos[2]);
    trunk.torsoPivot.add(inroMesh);
    inroGeo.dispose();

    const inroBandGeo = makeRoundedBox(0.044 * S, 0.016 * S, 0.062 * S, 0.005 * S, 2, 2.4);
    const inroBand = makeMesh('hip_inro_clasp_r', inroBandGeo, matBrass);
    inroBand.position.set(0, 0.005 * S, 0);
    inroMesh.add(inroBand);
    inroBandGeo.dispose();

    const sheathAnchorPos = torsoSpec.evalOuterSurfaceAt(0.095 * S, Math.PI * 0.48, 0.012 * S);
    const sheathLoopGeo = makeRoundedBox(0.036 * S, 0.044 * S, 0.052 * S, 0.010 * S, 2, 2.4);
    const sheathLoop = makeMesh('hip_sheath_loop_l', sheathLoopGeo, matCord);
    sheathLoop.position.set(sheathAnchorPos[0], sheathAnchorPos[1], sheathAnchorPos[2]);
    trunk.torsoPivot.add(sheathLoop);
    sheathLoopGeo.dispose();

    // ---- Back-View Focal Anchor: Ceremonial Agemaki Bow Knot & Tassels ----
    const agemakiPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, Math.PI, 0.014 * S);
    const agemakiY = trunk.toUpperTorsoY(agemakiPos[1]);
    const agemakiHubGeo = makeRoundedBox(0.052 * S, 0.046 * S, 0.030 * S, 0.014 * S, 2, 2.5);
    const agemakiHub = markNamedPart(makeMesh('agemaki_center_knot', agemakiHubGeo, matCord));
    agemakiHub.position.set(0, agemakiY, agemakiPos[2]);
    trunk.upperTorsoHost.add(agemakiHub);
    agemakiHubGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const loopPts = [
            [0, 0, 0],
            [sgn * 0.055 * S, 0.032 * S, -0.014 * S],
            [sgn * 0.088 * S, 0.0, -0.018 * S],
            [sgn * 0.052 * S, -0.030 * S, -0.012 * S],
            [0, -0.008 * S, 0]
        ];
        const loopGeo = makeTaperedTube(loopPts, 0.014 * S, 12, 8);
        const loopMesh = makeMesh(`agemaki_bow_${tag}`, loopGeo, matCord);
        agemakiHub.add(loopMesh);
        loopGeo.dispose();

        const tasselPts = [
            [sgn * 0.018 * S, -0.012 * S, -0.004 * S],
            [sgn * 0.036 * S, -0.085 * S, -0.016 * S],
            [sgn * 0.048 * S, -0.155 * S, -0.022 * S]
        ];
        const tasselGeo = makeTaperedTube(tasselPts, [0.010 * S, 0.012 * S, 0.017 * S], 8, 8);
        const tasselMesh = makeMesh(`agemaki_tassel_${tag}`, tasselGeo, matCord);
        agemakiHub.add(tasselMesh);
        tasselGeo.dispose();

        const beadGeo = makeRoundedBox(0.022 * S, 0.022 * S, 0.022 * S, 0.008 * S, 2, 2.5);
        const beadMesh = makeMesh(`agemaki_bead_${tag}`, beadGeo, matBrass);
        beadMesh.position.set(sgn * 0.036 * S, -0.085 * S, -0.016 * S);
        agemakiHub.add(beadMesh);
        beadGeo.dispose();
    }

    // ---- Neck Column, Sculpted Collar Ring & Head ----
    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.064 * S, 0.115 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const rCollar = 0.072 * S;
    const collarGeo = makeLatheProfile([
        [rCollar * 0.84, 0], [rCollar * 1.12, 0.006 * S], [rCollar * 1.18, 0.028 * S],
        [rCollar * 1.05, 0.046 * S], [rCollar * 0.84, 0.044 * S], [rCollar * 0.84, 0]
    ], 18);
    const collarMesh = makeMesh('samurai_neck_collar', collarGeo, matCloth);
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.022 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.064 * L.headH;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const eyeObj = buildStylizedEye(`eye_${tag}`, {
            radius: rEye, irisColor: pal.iris, pupilShape: 'round', highlightStyle: 'single',
            showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22
        });

        const blushGeo = makeRoundedBox(0.038 * S, 0.016 * S, 0.010 * S, 0.005 * S, 2, 2.4);
        const blushMesh = makeMesh(`cheek_blush_${tag}`, blushGeo, matBlush, false);
        snapToSurface(blushMesh, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.002 * S
        });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: 'chiseled_bridge', mouthStyle: 'stoic_line'
    });

    const hair = buildStylizedHairstyle(L.headH, 'topknot', matHair, {
        underHelmet: headgearStyle !== 'topknot_bare',
        hasTail: headgearStyle === 'topknot_bare',
        claspMat: matBrass
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    // ---- Kabuto Helmet, Shikoro Neck Guard, Fukigaeshi Wings & Maedate Crest ----
    if (headgearStyle !== 'topknot_bare') {
        const helmCfg = {
            style: 'open_face',
            expand: 1.07,
            crownExpand: 1.09,
            sideExpand: 1.08,
            backExpand: 1.09,
            wallThick: 0.022 * S,
            faceOpenHalfWDeg: 62,
            faceTopElevDeg: 22,
            faceBotElevDeg: -32,
            browOverhang: 0.024 * S,
            napeFlare: 0.028 * S,
            crownRidge: 0.016 * S
        };
        const kabutoGeo = makeHelmetShell(L.headH, helmCfg);
        const kabutoMesh = markNamedPart(makeMesh('kabuto_helmet_shell', kabutoGeo, matIron));
        kabutoMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(kabutoMesh);
        kabutoGeo.dispose();

        const crownPt = evalVinylHeadPoint(L.headH, 0, 90, 0.036 * S);
        const tehenGeo = makeLatheProfile([
            [0, 0], [0.038 * S, 0], [0.034 * S, 0.016 * S], [0.020 * S, 0.022 * S], [0, 0.018 * S]
        ], 14);
        const tehenMesh = makeMesh('kabuto_tehen_crown', tehenGeo, matBrass);
        tehenMesh.position.set(crownPt[0], L.headH * 0.46 + crownPt[1] - 0.008 * S, crownPt[2]);
        trunk.headPivot.add(tehenMesh);
        tehenGeo.dispose();

        // Tiered Shikoro back neck-guard plates
        for (let tier = 0; tier < 2; tier++) {
            const sW = (0.38 + tier * 0.05) * S;
            const sH = 0.068 * S;
            const sGeo = bakeConvexEdgeHighlight(makeCurvedPatch(sW, sH, 0.014 * S, 3.6 / sW, 0.4 / sH, { oval: 0.15 }), 0.10);
            const sMesh = makeMesh(`kabuto_shikoro_tier_${tier + 1}`, sGeo, tier === 0 ? matLacquer : matIron);
            sMesh.position.set(0, L.headH * (0.28 - tier * 0.13), -(L.headRz * (1.14 + tier * 0.09)));
            sMesh.rotation.set(-0.32 - tier * 0.08, Math.PI, 0);
            trunk.headPivot.add(sMesh);
            sGeo.dispose();
        }

        // Fukigaeshi swept temple ear-wings
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const wingPt = evalVinylHeadPoint(L.headH, sgn * 72, -2, 0.032 * S);
            const wingGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.075 * S, 0.092 * S, 0.014 * S, 2.2 / (0.075 * S), 0.8 / (0.092 * S), { oval: 0.4 }), 0.10);
            const wingMesh = makeMesh(`kabuto_fukigaeshi_${tag}`, wingGeo, matLacquer);
            wingMesh.position.set(wingPt[0], L.headH * 0.46 + wingPt[1], wingPt[2]);
            wingMesh.rotation.set(0.12, sgn * 1.15, -sgn * 0.22);
            trunk.headPivot.add(wingMesh);
            wingGeo.dispose();

            const rivetGeo = makeRoundedBox(0.022 * S, 0.022 * S, 0.014 * S, 0.006 * S, 2, 2.4);
            const rivetMesh = makeMesh(`kabuto_fukigaeshi_stud_${tag}`, rivetGeo, matBrass);
            rivetMesh.position.set(0, 0, 0.009 * S);
            wingMesh.add(rivetMesh);
            rivetGeo.dispose();
        }

        // Maedate Front Helmet Crest
        const browPt = evalVinylHeadPoint(L.headH, 0, 34, 0.032 * S);
        const browY = L.headH * 0.46 + browPt[1];
        const crestBaseGeo = makeRoundedBox(0.056 * S, 0.048 * S, 0.028 * S, 0.010 * S, 2, 2.4);
        const crestBase = markNamedPart(makeMesh('kabuto_maedate_base', crestBaseGeo, matBrass));
        crestBase.position.set(0, browY, browPt[2]);
        trunk.headPivot.add(crestBase);
        crestBaseGeo.dispose();

        if (headgearStyle === 'kabuto_crescent') {
            for (const sgn of [-1, 1]) {
                const tag = sgn > 0 ? 'l' : 'r';
                const hornPts = [
                    [sgn * 0.012 * S, 0.005 * S, 0.006 * S],
                    [sgn * 0.095 * S, 0.055 * S, 0.010 * S],
                    [sgn * 0.155 * S, 0.145 * S, 0.004 * S],
                    [sgn * 0.115 * S, 0.225 * S, -0.006 * S]
                ];
                const hornGeo = makeTaperedTube(hornPts, [0.018 * S, 0.022 * S, 0.014 * S, 0.005 * S], 14, 8, {
                    profile: 'blade_lock', aspect: 0.45, widthHint: [0, 0, 1]
                });
                const hornMesh = makeMesh(`kabuto_kuwagata_${tag}`, hornGeo, matBrass);
                crestBase.add(hornMesh);
                hornGeo.dispose();
            }
            const sunGeo = makeLatheProfile([
                [0, -0.006 * S], [0.036 * S, -0.006 * S], [0.036 * S, 0.010 * S], [0, 0.010 * S]
            ], 16);
            sunGeo.rotateX(Math.PI * 0.5);
            const sunMesh = makeMesh('kabuto_sun_disc', sunGeo, matGem, false);
            sunMesh.position.set(0, 0.055 * S, 0.008 * S);
            crestBase.add(sunMesh);
            sunGeo.dispose();
        } else {
            for (const sgn of [-1, 1]) {
                const tag = sgn > 0 ? 'l' : 'r';
                const oniPts = [
                    [sgn * 0.022 * S, 0.010 * S, 0.006 * S],
                    [sgn * 0.075 * S, 0.095 * S, 0.022 * S],
                    [sgn * 0.125 * S, 0.185 * S, 0.012 * S],
                    [sgn * 0.150 * S, 0.255 * S, -0.010 * S]
                ];
                const oniGeo = makeTaperedTube(oniPts, [0.024 * S, 0.020 * S, 0.012 * S, 0.004 * S], 14, 10);
                const oniMesh = makeMesh(`kabuto_oni_horn_${tag}`, oniGeo, matBrass);
                crestBase.add(oniMesh);
                oniGeo.dispose();
            }
            const oniGemGeo = makeRoundedBox(0.034 * S, 0.044 * S, 0.020 * S, 0.008 * S, 2, 2.4);
            const oniGem = makeMesh('kabuto_oni_gem', oniGemGeo, matGem, false);
            oniGem.position.set(0, 0.028 * S, 0.012 * S);
            crestBase.add(oniGem);
            oniGemGeo.dispose();
        }
    }

    // ---- Arms, Kote Armored Sleeves, Sode Pauldrons & Mitten Hands ----
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matCloth, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.060 * S, rJoint: 0.050 * S, rEnd: 0.043 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const koteUpperGeo = makeConformedLimbCuff(arm, {
            segment: 'upper', yStartFrac: 0.28, yEndFrac: 0.88,
            clearance: 0.014 * S, flareTop: 0.008 * S, flareBot: 0.006 * S
        });
        arm.upperAttachFrame.add(makeMesh(`kote_sleeve_${side}`, koteUpperGeo, matLacquer));
        koteUpperGeo.dispose();

        const koteBracerGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.14, yEndFrac: 0.88,
            clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.006 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`kote_bracer_${side}`, koteBracerGeo, matIron));
        koteBracerGeo.dispose();

        const tekkoGeo = makeRoundedBox(0.052 * S, 0.046 * S, 0.018 * S, 0.006 * S, 2, 2.4);
        const tekkoMesh = makeMesh(`tekko_guard_${side}`, tekkoGeo, matBrass);
        tekkoMesh.position.set(sgn * 0.036 * S, -L.lowerArmLen * 0.82, 0.012 * S);
        arm.lowerAttachFrame.add(tekkoMesh);
        tekkoGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        // Layered Sode Samurai Shoulder Armor (pauldronsTier >= 2)
        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(
                `pauldron_${side}_pivot`,
                trunk.upperTorsoHost,
                [sgn * (L.shoulderHalfW - 0.012 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.038 * S), 0],
                {
                    role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                    limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
                }
            );
            const tierCount = pauldronsTier === 3 ? 3 : 2;
            const sodeW = 0.155 * S * (pauldronsTier === 3 ? 1.12 : 1.0);
            const sodeH = 0.068 * S;
            for (let t = 0; t < tierCount; t++) {
                const pGeo = bakeConvexEdgeHighlight(
                    makeCurvedPatch(sodeW - t * 0.008 * S, sodeH, 0.016 * S, 1.8 / sodeW, 0.5 / sodeH, { oval: 0.14 }),
                    0.12
                );
                const pMesh = makeMesh(`sode_plate_${side}_${t + 1}`, pGeo, t === 0 ? matBrass : matLacquer);
                pMesh.rotation.set(0, sgn * Math.PI * 0.5, -sgn * (0.28 + t * 0.06));
                pMesh.position.set(sgn * (0.048 * S + t * 0.018 * S), 0.012 * S - t * 0.056 * S, 0);
                pPivot.add(pMesh);
                pGeo.dispose();
            }
            if (pauldronsTier === 3) {
                const capGeo = makeRoundedBox(0.068 * S, 0.024 * S, 0.095 * S, 0.008 * S, 2, 2.4);
                const capMesh = makeMesh(`sode_crest_${side}`, capGeo, matBrass);
                capMesh.position.set(sgn * 0.036 * S, 0.042 * S, 0);
                capMesh.rotation.z = -sgn * 0.25;
                pPivot.add(capMesh);
                capGeo.dispose();
            }
        }
    }

    // ---- Legs, Haidate Thigh Guards, Suneate Greaves & Armored Boots ----
    const legLimitScale = 0.72;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matCloth, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.070 * S, rJoint: 0.058 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0],
            isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        const upperSpec = { ...leg.jointSpecs.upper };
        if (upperSpec.limitsDeg && upperSpec.limitsDeg.x) {
            upperSpec.limitsDeg = {
                ...upperSpec.limitsDeg,
                x: [
                    Math.round(upperSpec.limitsDeg.x[0] * legLimitScale),
                    Math.round(upperSpec.limitsDeg.x[1] * legLimitScale)
                ]
            };
        }
        registerJoint(leg.upperBone, upperSpec);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const haidateGeo = makeConformedLimbCuff(leg, {
            segment: 'upper', yStartFrac: 0.35, yEndFrac: 0.88,
            clearance: 0.015 * S, flareTop: 0.008 * S, flareBot: 0.012 * S
        });
        leg.upperAttachFrame.add(makeMesh(`haidate_guard_${side}`, haidateGeo, matIron));
        haidateGeo.dispose();

        const suneateGeo = makeConformedLimbCuff(leg, {
            segment: 'lower', yStartFrac: 0.10, yEndFrac: 0.72,
            clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.006 * S
        });
        leg.lowerAttachFrame.add(makeMesh(`suneate_greave_${side}`, suneateGeo, matLacquer));
        suneateGeo.dispose();

        const kneeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.074 * S, 0.036 * S, 0.014 * S, 2, 2.4), 0.12);
        const kneeMesh = makeMesh(`tateage_knee_${side}`, kneeGeo, matBrass);
        kneeMesh.position.set(0, -0.012 * S, 0.058 * S);
        leg.lowerAttachFrame.add(kneeMesh);
        kneeGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matIron, hardware: matBrass
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    // ---- Mandatory & Role-Specific Sockets + Analytical Capsule Collider ----
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.96, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.66), -(L.torsoD * 0.56)], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [pelvisW * 0.5 + 0.032 * S, 0.04 * S, 0.01 * S], [0.22, 0, 0], {
        accepts: ['weapon_melee']
    });

    addAutoCollider(animGroup, { name: 'col_samurai_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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