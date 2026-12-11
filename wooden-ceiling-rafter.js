// Asset: wooden_ceiling_rafter | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2.0m modular pitched timber ceiling rafter bay with selectable truss bracing, forged iron gussets, and optional hanging lantern.

export const meta = {
    id: 'wooden_ceiling_rafter',
    name: 'Wooden Ceiling Rafter',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'ceiling_truss', 'tiling_rafter'],
    sceneTags: ['wood', 'ceiling', 'rafter', 'truss', 'beam', 'modular', 'medieval', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'warm_oak', options: ['warm_oak', 'smoked_walnut', 'nordic_pine'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        rafterPitch: { type: 'number', group: 'proportion', default: 0.78, min: 0.52, max: 1.04, step: 0.13 },
        trussCount: { type: 'number', group: 'structure', default: 2, min: 2, max: 3, step: 1 },
        braceStyle: { type: 'select', group: 'structure', default: 'king_post', options: ['king_post', 'hammer_beam', 'collar_tie'] },
        hasHangingLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Oak King-Post Bay', values: { colorway: 'warm_oak', accentColor: '', rafterPitch: 0.78, trussCount: 2, braceStyle: 'king_post', hasHangingLantern: true, nightMode: false } },
        compact_min: { label: 'Low Pine Collar-Tie', values: { colorway: 'nordic_pine', accentColor: '', rafterPitch: 0.52, trussCount: 2, braceStyle: 'collar_tie', hasHangingLantern: false, nightMode: false } },
        grand_max: { label: 'Grand Walnut Hammer-Beam', values: { colorway: 'smoked_walnut', accentColor: '', rafterPitch: 1.04, trussCount: 3, braceStyle: 'hammer_beam', hasHangingLantern: true, nightMode: false } },
        night_or_state: { label: 'Lantern-Lit Night Bay', values: { colorway: 'warm_oak', accentColor: '#FF9E2C', rafterPitch: 0.78, trussCount: 3, braceStyle: 'king_post', hasHangingLantern: true, nightMode: true } },
        alt_silhouette: { label: 'Steep Nordic Hammer-Beam', values: { colorway: 'nordic_pine', accentColor: '#FFB84D', rafterPitch: 0.91, trussCount: 2, braceStyle: 'hammer_beam', hasHangingLantern: false, nightMode: false } }
    },
    relatedAssets: ['timber_framing_wall', 'stone_hearth_chimney', 'forged_iron_chandelier', 'wooden_attic_floor_tile'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['warm_oak', 'smoked_walnut', 'nordic_pine'], 'warm_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const rafterPitch = clamp(options.rafterPitch, 0.52, 1.04, 0.78);
    const trussCount = clampInt(options.trussCount, 2, 3, 2);
    const braceStyle = pick(options.braceStyle, ['king_post', 'hammer_beam', 'collar_tie'], 'king_post');
    const hasHangingLantern = options.hasHangingLantern !== undefined ? Boolean(options.hasHangingLantern) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, rafterPitch, trussCount, braceStyle, hasHangingLantern, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        warm_oak: { primary: '#9C6B3F', dark: '#6E4726', light: '#B88758', iron: '#363C45', brass: '#D4A24C', glow: '#FF9E2C' },
        smoked_walnut: { primary: '#6B4830', dark: '#462D1D', light: '#8A6245', iron: '#2C313A', brass: '#C89644', glow: '#FF8C24' },
        nordic_pine: { primary: '#BA9060', dark: '#8A633C', light: '#D2AC7E', iron: '#3E4550', brass: '#DDB05A', glow: '#FFB84D' }
    };
    const pal = PALETTES[colorway] || PALETTES.warm_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const bayW = 2.0;
    const bayD = 1.64;
    const plateH = 0.14;
    const plateD = 0.16;
    const runZ = bayD * 0.5 - plateD * 0.5;
    const riseY = rafterPitch;
    const slopeAng = Math.atan2(riseY, runZ);
    const slopeLen = Math.hypot(runZ, riseY);
    const ridgeY = plateH + riseY + 0.03;

    const L = strictLayout({
        bayW,
        bayD,
        plateH,
        plateD,
        plateZ: runZ,
        tieH: 0.15,
        tieW: 0.13,
        tieY: plateH * 0.5 + 0.025,
        tieSpanZ: bayD - 0.04,
        rafterW: 0.11,
        rafterH: 0.12,
        ridgeH: 0.15,
        ridgeD: 0.12,
        ridgeY,
        runZ,
        riseY,
        slopeAng,
        slopeLen,
        purlinH: 0.085,
        purlinD: 0.095,
        lathH: 0.036,
        lathD: 0.068,
        totalH: ridgeY + 0.14,
        rBolt: 0.014,
        rPeg: 0.015,
        rChain: 0.018
    });

    const matTimberPrimary = makeMat('mat_rafter_wood_main', 'wood_natural', {
        color: pal.primary,
        roughness: 0.76,
        metalness: 0.03,
        microTexture: true,
        microKind: 'wood',
        weathering: roleProfile.weatheringPreset || 'subtle',
        aoYRange: [0, L.totalH]
    });
    const matTimberDark = makeMat('mat_rafter_wood_dark', 'wood_natural', {
        color: pal.dark,
        roughness: 0.72,
        metalness: 0.04,
        microTexture: true,
        microKind: 'wood',
        weathering: roleProfile.weatheringPreset || 'subtle',
        aoYRange: [0, L.totalH]
    });
    const matLathLight = makeMat('mat_rafter_lath', 'secondary_trim', {
        color: pal.light,
        roughness: 0.80,
        metalness: 0.02,
        microTexture: true,
        microKind: 'wood',
        aoYRange: [0, L.totalH]
    });
    const matIron = makeMat('mat_rafter_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.30,
        metalness: 0.56,
        hdrMetalness: 0.86,
        microTexture: true,
        microKind: 'metal'
    });
    const matBrass = makeMat('mat_rafter_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.24,
        metalness: 0.58,
        hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: '#FFF2D6',
        roughness: 0.12,
        metalness: 0.10,
        transparent: true,
        opacity: 0.42,
        depthWrite: false,
        side: THREE.FrontSide
    });
    const matFlame = makeMat('mat_lantern_flame', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.05,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matGuildStamp = makeCanvasDecal('mat_rafter_guild_stamp', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(42, 24, 12, 0.78)';
        ctx.fillStyle = 'rgba(42, 24, 12, 0.82)';
        ctx.lineWidth = 6;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.beginPath();
        ctx.moveTo(46, h * 0.68);
        ctx.lineTo(82, h * 0.30);
        ctx.lineTo(118, h * 0.68);
        ctx.moveTo(60, h * 0.54);
        ctx.lineTo(104, h * 0.54);
        ctx.stroke();
        ctx.font = 'bold 34px Georgia, serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('GUILD BAY II', 142, h * 0.50, w - 176);
    }, { width: 512, height: 128, roughness: 0.82, metalness: 0.02, alphaTest: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.warm_oak;
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rafter_wood_main) matByName.mat_rafter_wood_main.color.set(p.primary);
        if (matByName.mat_rafter_wood_dark) matByName.mat_rafter_wood_dark.color.set(p.dark);
        if (matByName.mat_rafter_lath) matByName.mat_rafter_lath.color.set(p.light);
        if (matByName.mat_rafter_iron) matByName.mat_rafter_iron.color.set(p.iron);
        if (matByName.mat_rafter_brass) matByName.mat_rafter_brass.color.set(p.brass);
        if (matByName.mat_lantern_flame) {
            matByName.mat_lantern_flame.color.set(gHex);
            setDayEmissive(matByName.mat_lantern_flame, gHex, 0.32);
            setNightEmissive(matByName.mat_lantern_flame, gHex, 1.55);
        }
    });

    const wallPlateGeo = makeRoundedBox(L.bayW, L.plateH, L.plateD, 0.014, { segments: 2, smoothness: 2.5, flatAxes: ['x'] });
    let frontWallPlate = null;
    for (const sgnZ of [-1, 1]) {
        const tag = sgnZ > 0 ? 'front' : 'rear';
        const plate = markNamedPart(makeMesh(`wall_plate_${tag}`, wallPlateGeo, matTimberDark));
        plate.position.set(0, L.plateH * 0.5, sgnZ * L.plateZ);
        animGroup.add(plate);
        if (sgnZ > 0) frontWallPlate = plate;
    }
    wallPlateGeo.dispose();

    if (frontWallPlate) {
        mountSurfaceDecal('rafter_guild_stamp', frontWallPlate, matGuildStamp, [0.42, 0.105], {
            face: '+z',
            surfaceOffset: 0.0045,
            conformToSurface: 'auto'
        });
    }

    const ridgeGeo = makeRoundedBox(L.bayW, L.ridgeH, L.ridgeD, 0.014, { segments: 2, smoothness: 2.5, flatAxes: ['x'] });
    const ridgeBeam = markNamedPart(makeMesh('ridge_beam', ridgeGeo, matTimberDark));
    ridgeBeam.position.set(0, L.ridgeY, 0);
    animGroup.add(ridgeBeam);
    ridgeGeo.dispose();

    const purlinGeo = makeRoundedBox(L.bayW, L.purlinH, L.purlinD, 0.010, { segments: 2, smoothness: 2.5, flatAxes: ['x'] });
    const lathGeo = makeRoundedBox(L.bayW, L.lathH, L.lathD, 0.006, { segments: 1, smoothness: 2.4, flatAxes: ['x'] });
    const lathUs = [0.24, 0.78];

    for (const sgnZ of [-1, 1]) {
        const tag = sgnZ > 0 ? 'front' : 'rear';
        const uPurlin = 0.50;
        const pZ = sgnZ * L.runZ * uPurlin;
        const pY = L.plateH + L.riseY * (1 - uPurlin) + 0.03 + L.rafterH * 0.5 + L.purlinH * 0.5 - 0.016;
        const purlin = markNamedPart(makeMesh(`mid_purlin_${tag}`, purlinGeo, matTimberPrimary));
        purlin.position.set(0, pY, pZ);
        purlin.rotation.x = sgnZ * L.slopeAng;
        animGroup.add(purlin);

        for (let li = 0; li < lathUs.length; li++) {
            const u = lathUs[li];
            const lZ = sgnZ * L.runZ * u;
            const lY = L.plateH + L.riseY * (1 - u) + 0.03 + L.rafterH * 0.5 + L.lathH * 0.5 - 0.008;
            const lath = makeMesh(`roof_lath_${tag}_${li + 1}`, lathGeo, matLathLight);
            lath.position.set(0, lY, lZ);
            lath.rotation.x = sgnZ * L.slopeAng;
            animGroup.add(lath);
        }
    }
    purlinGeo.dispose();
    lathGeo.dispose();

    const trussXs = trussCount === 3 ? [-0.66, 0.0, 0.66] : [-0.54, 0.54];
    const tieGeo = makeRoundedBox(L.tieW, L.tieH, L.tieSpanZ, 0.014, 2, 2.5);
    const rafterGeo = makeRoundedBox(L.rafterW, L.rafterH, L.slopeLen + 0.08, 0.012, 2, 2.5);
    const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.14, -0.05], [0.14, -0.05], [0.06, 0.08], [-0.06, 0.08]],
        0.014, 0.004, { axis: 'x', cornerRadius: 0.010 }
    ));
    const eaveStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tieW + 0.024, 0.055, 0.14, 0.006, 1, 2.6));
    const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.024, 6);
    boltGeo.rotateZ(Math.PI * 0.5);
    const pegGeo = new THREE.CylinderGeometry(L.rPeg, L.rPeg, L.tieW + 0.028, 6);
    pegGeo.rotateZ(Math.PI * 0.5);

    for (let ti = 0; ti < trussXs.length; ti++) {
        const tx = trussXs[ti];
        const tIdx = ti + 1;
        const tiltJitter = (rand() - 0.5) * 0.012;

        const tie = markNamedPart(makeMesh(`truss_tie_${tIdx}`, tieGeo, matTimberPrimary));
        tie.position.set(tx, L.tieY, 0);
        tie.rotation.z = tiltJitter;
        animGroup.add(tie);

        for (const sgnZ of [-1, 1]) {
            const sideTag = sgnZ > 0 ? 'f' : 'b';
            const rafter = markNamedPart(makeMesh(`truss_rafter_${tIdx}_${sideTag}`, rafterGeo, matTimberPrimary));
            rafter.position.set(tx, L.plateH + L.riseY * 0.5 + 0.03, sgnZ * L.runZ * 0.5);
            rafter.rotation.x = sgnZ * L.slopeAng;
            animGroup.add(rafter);

            const strap = makeMesh(`eave_iron_strap_${tIdx}_${sideTag}`, eaveStrapGeo, matIron);
            strap.position.set(tx, L.plateH + 0.02, sgnZ * (L.plateZ - 0.02));
            animGroup.add(strap);

            const peg = makeMesh(`eave_wood_peg_${tIdx}_${sideTag}`, pegGeo, matTimberDark);
            peg.position.set(tx, L.tieY + 0.02, sgnZ * (L.plateZ - 0.08));
            animGroup.add(peg);
        }

        for (const sgnX of [-1, 1]) {
            const xTag = sgnX > 0 ? 'l' : 'r';
            const gusset = makeMesh(`apex_gusset_${tIdx}_${xTag}`, gussetGeo, matIron);
            gusset.position.set(tx + sgnX * (L.rafterW * 0.5 + 0.008), L.ridgeY - 0.045, 0);
            animGroup.add(gusset);

            for (const bz of [-0.075, 0.0, 0.075]) {
                const bolt = makeMesh(`apex_bolt_${tIdx}_${xTag}_${bz > 0 ? 'f' : bz < 0 ? 'b' : 'c'}`, boltGeo, matBrass);
                bolt.position.set(tx + sgnX * (L.rafterW * 0.5 + 0.016), L.ridgeY - (bz === 0 ? 0.005 : 0.068), bz);
                animGroup.add(bolt);
            }
        }

        if (braceStyle === 'king_post') {
            const kpH = L.riseY + 0.04;
            const kp = markNamedPart(makeMesh(`king_post_${tIdx}`, makeRoundedBox(0.10, kpH, 0.10, 0.012, 2, 2.5), matTimberDark));
            kp.position.set(tx, L.tieY + kpH * 0.5, 0);
            animGroup.add(kp);

            const jowlGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.118, 0.075, 0.145, 0.010, 1, 2.6));
            const jowlBot = makeMesh(`king_jowl_bot_${tIdx}`, jowlGeo, matTimberDark);
            jowlBot.position.set(tx, L.tieY + L.tieH * 0.5 + 0.03, 0);
            animGroup.add(jowlBot);
            jowlGeo.dispose();

            for (const sgnZ of [-1, 1]) {
                const sTag = sgnZ > 0 ? 'f' : 'b';
                makeStrutBetween(
                    `king_strut_${tIdx}_${sTag}`,
                    [tx, L.tieY + 0.11, sgnZ * 0.03],
                    [tx, L.plateH + L.riseY * 0.52 + 0.02, sgnZ * L.runZ * 0.48],
                    [0.036, 0.036],
                    matTimberPrimary,
                    { embed: 0.025, radialSeg: 6, parent: animGroup }
                );
            }
        } else if (braceStyle === 'hammer_beam') {
            const hbY = L.tieY + L.tieH * 0.5 + 0.14;
            const hbLen = 0.34;
            const hbGeo = makeRoundedBox(0.10, 0.095, hbLen, 0.012, 2, 2.5);
            const postH = Math.max(0.16, L.riseY * 0.46 - 0.08);
            const postGeo = makeRoundedBox(0.092, postH, 0.092, 0.010, 2, 2.5);

            for (const sgnZ of [-1, 1]) {
                const sTag = sgnZ > 0 ? 'f' : 'b';
                const hbZ = sgnZ * (L.plateZ - hbLen * 0.5 + 0.02);
                const hb = markNamedPart(makeMesh(`hammer_beam_${tIdx}_${sTag}`, hbGeo, matTimberDark));
                hb.position.set(tx, hbY, hbZ);
                animGroup.add(hb);

                const innerZ = sgnZ * (L.plateZ - hbLen + 0.06);
                const post = makeMesh(`hammer_post_${tIdx}_${sTag}`, postGeo, matTimberPrimary);
                post.position.set(tx, hbY + postH * 0.5 + 0.02, innerZ);
                animGroup.add(post);

                makeStrutBetween(
                    `hammer_knee_${tIdx}_${sTag}`,
                    [tx, L.tieY + 0.02, sgnZ * (L.plateZ - 0.04)],
                    [tx, hbY - 0.01, innerZ],
                    [0.036, 0.032],
                    matTimberDark,
                    { embed: 0.024, radialSeg: 6, parent: animGroup }
                );
            }
            hbGeo.dispose();
            postGeo.dispose();

            const collarY = L.plateH + L.riseY * 0.62 + 0.02;
            const collarSpan = L.runZ * 0.78;
            const collar = markNamedPart(makeMesh(`hammer_collar_${tIdx}`, makeRoundedBox(0.096, 0.095, collarSpan, 0.010, 2, 2.5), matTimberDark));
            collar.position.set(tx, collarY, 0);
            animGroup.add(collar);
        } else {
            const collarY = L.plateH + L.riseY * 0.52 + 0.02;
            const collarSpan = L.runZ * 0.96;
            const collar = markNamedPart(makeMesh(`collar_tie_${tIdx}`, makeRoundedBox(0.10, 0.10, collarSpan, 0.012, 2, 2.5), matTimberDark));
            collar.position.set(tx, collarY, 0);
            animGroup.add(collar);

            const qH = collarY - L.tieY;
            const qGeo = makeRoundedBox(0.088, qH, 0.088, 0.010, 2, 2.5);
            for (const sgnZ of [-1, 1]) {
                const sTag = sgnZ > 0 ? 'f' : 'b';
                const qZ = sgnZ * L.runZ * 0.36;
                const qPost = makeMesh(`queen_post_${tIdx}_${sTag}`, qGeo, matTimberPrimary);
                qPost.position.set(tx, L.tieY + qH * 0.5, qZ);
                animGroup.add(qPost);

                makeStrutBetween(
                    `collar_brace_${tIdx}_${sTag}`,
                    [tx, L.tieY + 0.04, sgnZ * L.runZ * 0.72],
                    [tx, collarY - 0.02, qZ],
                    [0.030, 0.030],
                    matTimberDark,
                    { embed: 0.022, radialSeg: 6, parent: animGroup }
                );
            }
            qGeo.dispose();
        }
    }

    tieGeo.dispose();
    rafterGeo.dispose();
    gussetGeo.dispose();
    eaveStrapGeo.dispose();
    boltGeo.dispose();
    pegGeo.dispose();

    const lanternXs = trussCount === 3 ? [-0.33, 0.33] : [0.0];
    if (hasHangingLantern) {
        const hookGeo = new THREE.TorusGeometry(0.030, 0.009, 6, 12);
        const linkGeo = new THREE.TorusGeometry(L.rChain, 0.006, 6, 10);
        const capGeo = makeLatheProfile([
            [0, 0.0], [0.095, 0.0], [0.072, 0.036], [0.032, 0.056], [0, 0.068]
        ], 8);
        const baseGeo = makeLatheProfile([
            [0, -0.028], [0.036, -0.016], [0.078, 0.0], [0.072, 0.024], [0, 0.024]
        ], 8);
        const glassGeo = new THREE.CylinderGeometry(0.062, 0.052, 0.135, 8);
        const flameGeo = makeFaceted(new THREE.OctahedronGeometry(0.032, 0));
        const cageBarGeo = new THREE.CylinderGeometry(0.006, 0.006, 0.145, 6);

        const ridgeBotY = L.ridgeY - L.ridgeH * 0.5;
        for (let li = 0; li < lanternXs.length; li++) {
            const lx = lanternXs[li];
            const idx = li + 1;

            const hook = makeMesh(`lantern_hook_${idx}`, hookGeo, matIron);
            hook.position.set(lx, ridgeBotY - 0.014, 0);
            animGroup.add(hook);

            for (let ci = 0; ci < 3; ci++) {
                const link = makeMesh(`lantern_chain_${idx}_${ci + 1}`, linkGeo, matIron);
                link.position.set(lx, ridgeBotY - 0.044 - ci * 0.028, 0);
                link.rotation.y = (ci % 2) * (Math.PI * 0.5);
                animGroup.add(link);
            }

            const capY = ridgeBotY - 0.165;
            const cap = markNamedPart(makeMesh(`lantern_cap_${idx}`, capGeo, matBrass));
            cap.position.set(lx, capY, 0);
            animGroup.add(cap);

            const glassY = capY - 0.068;
            const glass = makeMesh(`lantern_glass_${idx}`, glassGeo, matGlass, false);
            glass.position.set(lx, glassY, 0);
            animGroup.add(glass);

            const flame = markNamedPart(makeMesh(`lantern_flame_${idx}`, flameGeo, matFlame, false));
            flame.position.set(lx, glassY - 0.008, 0);
            animGroup.add(flame);

            const base = makeMesh(`lantern_base_${idx}`, baseGeo, matBrass);
            base.position.set(lx, capY - 0.142, 0);
            animGroup.add(base);

            for (let bi = 0; bi < 4; bi++) {
                const ang = bi * (Math.PI * 0.5) + Math.PI * 0.25;
                const bar = makeMesh(`lantern_cage_${idx}_${bi + 1}`, cageBarGeo, matIron);
                bar.position.set(lx + Math.cos(ang) * 0.068, glassY, Math.sin(ang) * 0.068);
                animGroup.add(bar);
            }
        }

        hookGeo.dispose();
        linkGeo.dispose();
        capGeo.dispose();
        baseGeo.dispose();
        glassGeo.dispose();
        flameGeo.dispose();
        cageBarGeo.dispose();
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('ceiling_hang', animGroup, [lanternXs[0], L.ridgeY - L.ridgeH * 0.5, 0], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider(animGroup, { name: 'col_rafter_bay', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}