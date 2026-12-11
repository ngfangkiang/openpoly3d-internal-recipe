// Asset: modular_wooden_dock_stairs | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2.000m Grid-Locked Maritime Timber Dock Stairs with Configurable Rope/Timber Railings & Lantern

export const meta = {
    id: 'modular_wooden_dock_stairs',
    name: 'Modular Wooden Dock Stairs',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'walkable_stairs', 'dock_access', 'tiling_stairs'],
    sceneTags: ['dock', 'pier', 'stairs', 'wooden', 'maritime', 'harbor', 'modular', 'cozy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'warm_cedar', options: ['warm_cedar', 'weathered_driftwood', 'dark_harbor_oak'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stairHeight: { type: 'number', group: 'proportion', default: 1.2, min: 0.8, max: 1.6, step: 0.2 },
        stepCount: { type: 'number', group: 'proportion', default: 5, min: 4, max: 7, step: 1 },
        railingStyle: { type: 'select', group: 'structure', default: 'rope_posts', options: ['rope_posts', 'timber_rail', 'none'] },
        hasDockLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Cedar Rope Dock Stairs', values: { colorway: 'warm_cedar', accentColor: '', stairHeight: 1.2, stepCount: 5, railingStyle: 'rope_posts', hasDockLantern: true, nightMode: false } },
        compact_min: { label: 'Low Open Pier Steps', values: { colorway: 'weathered_driftwood', accentColor: '', stairHeight: 0.8, stepCount: 4, railingStyle: 'none', hasDockLantern: false, nightMode: false } },
        grand_max: { label: 'Tall Oak Timber Stairs', values: { colorway: 'dark_harbor_oak', accentColor: '', stairHeight: 1.6, stepCount: 7, railingStyle: 'timber_rail', hasDockLantern: true, nightMode: false } },
        night_or_state: { label: 'Lantern Harbor Night', values: { colorway: 'dark_harbor_oak', accentColor: '#FF9E2C', stairHeight: 1.2, stepCount: 6, railingStyle: 'rope_posts', hasDockLantern: true, nightMode: true } },
        alt_silhouette: { label: 'Driftwood Timber Rail', values: { colorway: 'weathered_driftwood', accentColor: '#00E5FF', stairHeight: 1.4, stepCount: 6, railingStyle: 'timber_rail', hasDockLantern: false, nightMode: false } }
    },
    relatedAssets: ['modular_wooden_dock_deck', 'wooden_mooring_bollard', 'harbor_rope_fence', 'fishing_pier_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        wrapRibbonOnSurface, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['warm_cedar', 'weathered_driftwood', 'dark_harbor_oak'], 'warm_cedar');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stairHeight = clamp(options.stairHeight, 0.8, 1.6, 1.2);
    const stepCount = clampInt(options.stepCount, 4, 7, 5);
    const railingStyle = pick(options.railingStyle, ['rope_posts', 'timber_rail', 'none'], 'rope_posts');
    const hasDockLantern = options.hasDockLantern !== undefined ? Boolean(options.hasDockLantern) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, stairHeight, stepCount, railingStyle, hasDockLantern, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        warm_cedar: { plank: '#A46E42', timber: '#7C4E2B', damp: '#4B311D', rope: '#CBB183', iron: '#383F47', brass: '#D4A24C', glow: '#FF9E2C' },
        weathered_driftwood: { plank: '#9A8E7E', timber: '#756A5C', damp: '#4B453D', rope: '#D4C4A6', iron: '#3A414A', brass: '#C49A52', glow: '#FF9E2C' },
        dark_harbor_oak: { plank: '#6E4B32', timber: '#513521', damp: '#322116', rope: '#BFA374', iron: '#2F353D', brass: '#D4A24C', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.warm_cedar;
    const glowHex = resolveHex(accentColor, pal.glow);

    const riseVal = stairHeight / (stepCount + 1);
    const landingFrontZ = -0.46;
    const runFrontZ = 0.96;
    const runSpan = runFrontZ - landingFrontZ;
    const stepRunVal = runSpan / stepCount;
    const postX = 0.84;
    const railH = 0.82;
    const slopeAngle = Math.atan2(stairHeight - riseVal, runSpan);

    const L = strictLayout({
        width: 2.0,
        depth: 2.0,
        stairH: stairHeight,
        stepCount,
        rise: riseVal,
        stepRun: stepRunVal,
        treadH: 0.068,
        treadOverhang: 0.024,
        landingRearZ: -1.0,
        landingFrontZ,
        landingD: 0.54,
        runFrontZ,
        runSpan,
        postX,
        rPost: 0.072,
        rCollar: 0.086,
        rearPostZ: -0.82,
        midPostZ: -0.08,
        frontPostZ: 0.84,
        stringerW: 0.095,
        railH,
        slopeAngle
    });

    const aoRange = [0, L.stairH + (railingStyle === 'none' ? 0.15 : L.railH)];
    const matPlank = makeMat('mat_dock_plank', 'wood_natural', {
        color: pal.plank, roughness: 0.74, metalness: 0.02, aoYRange: aoRange,
        weathering: roleProfile.weatheringPreset
    });
    const matTimber = makeMat('mat_dock_timber', 'wood_natural', {
        color: pal.timber, roughness: 0.78, metalness: 0.02, aoYRange: aoRange,
        weathering: roleProfile.weatheringPreset
    });
    const matDamp = makeMat('mat_dock_damp', 'secondary_trim', {
        color: pal.damp, roughness: 0.84, metalness: 0.02, microKind: 'bark', aoYRange: [0, 0.36]
    });
    const matRope = makeMat('mat_dock_rope', 'cloth_accent', {
        color: pal.rope, roughness: 0.88, metalness: 0.0, microKind: 'woven_basket'
    });
    const matIron = makeMat('mat_dock_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_dock_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_dock_glass', 'glass_clear', {
        color: '#D8F1FF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_dock_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matStencil = makeCanvasDecal('mat_dock_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(248, 240, 222, 0.88)';
        ctx.strokeStyle = 'rgba(248, 240, 222, 0.82)';
        ctx.lineWidth = 4;
        ctx.strokeRect(10, 12, w - 20, h - 24);
        ctx.font = 'bold 52px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('PIER 04', w * 0.58, h * 0.52, w * 0.64);
        ctx.save();
        ctx.translate(16, 16);
        ctx.scale(0.32, 0.72);
        drawCivilizationMotif(ctx, w, h, 'maritime_anchor', {
            primaryColor: '#F8F0DE', accentColor: '#D4A24C', transparentBg: true
        });
        ctx.restore();
    }, { width: 256, height: 128, roughness: 0.82, metalness: 0.0 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.warm_cedar;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_dock_plank) matByName.mat_dock_plank.color.set(p.plank);
        if (matByName.mat_dock_timber) matByName.mat_dock_timber.color.set(p.timber);
        if (matByName.mat_dock_damp) matByName.mat_dock_damp.color.set(p.damp);
        if (matByName.mat_dock_rope) matByName.mat_dock_rope.color.set(p.rope);
        if (matByName.mat_dock_iron) matByName.mat_dock_iron.color.set(p.iron);
        if (matByName.mat_dock_brass) matByName.mat_dock_brass.color.set(p.brass);
        if (matByName.mat_dock_glow) {
            matByName.mat_dock_glow.color.set(g);
            setDayEmissive(matByName.mat_dock_glow, g, 0.32);
            setNightEmissive(matByName.mat_dock_glow, g, 1.65);
        }
    });

    const evalRunY = (zVal) => {
        if (zVal <= L.landingFrontZ) return L.stairH;
        const t = clamp((L.runFrontZ - zVal) / L.runSpan, 0, 1, 0);
        return L.rise + t * (L.stairH - L.rise);
    };

    const makePilingPost = (name, x, z, topY, hasCap = true) => {
        const h = Math.max(0.24, topY);
        const rBot = L.rPost * 1.06;
        const rTop = L.rPost * 0.96;
        const profile = [
            [0, 0], [rBot, 0], [rBot, 0.08],
            [L.rPost, h * 0.45], [rTop, h - 0.025],
            [rTop * 0.84, h], [0, h]
        ];
        const geo = makeLatheProfile(profile, 10);
        const post = markNamedPart(makeMesh(name, geo, matTimber));
        post.position.set(x, 0, z);
        animGroup.add(post);
        geo.dispose();

        const collarGeo = makeLatheProfile([
            [0, 0], [L.rCollar, 0], [L.rCollar * 0.98, 0.14],
            [L.rPost * 1.02, 0.20], [0, 0.20]
        ], 10);
        const collar = makeMesh(`${name}_footing`, collarGeo, matDamp);
        collar.position.set(x, 0, z);
        animGroup.add(collar);
        collarGeo.dispose();

        if (hasCap) {
            const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
                [0, 0], [rTop + 0.010, 0], [rTop + 0.010, 0.036], [0, 0.036]
            ], 10));
            const band = makeMesh(`${name}_band`, bandGeo, matIron);
            band.position.set(x, h - 0.09, z);
            animGroup.add(band);
            bandGeo.dispose();
        }
        return post;
    };

    const rearOuterTopY = railingStyle === 'none'
        ? L.stairH - L.treadH + 0.015
        : L.stairH + L.railH + 0.08;
    const midOuterTopY = railingStyle === 'none'
        ? evalRunY(L.midPostZ) - L.treadH - 0.015
        : evalRunY(L.midPostZ) + L.railH;
    const frontOuterTopY = railingStyle === 'none'
        ? L.rise - L.treadH + 0.010
        : L.rise + L.railH - 0.06;

    makePilingPost('piling_rear_center', 0, L.rearPostZ, L.stairH - L.treadH - 0.02, false);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makePilingPost(`piling_rear_${tag}`, sgn * L.postX, L.rearPostZ, rearOuterTopY, railingStyle !== 'none');
        makePilingPost(`piling_mid_${tag}`, sgn * L.postX, L.midPostZ, midOuterTopY, railingStyle !== 'none');
        makePilingPost(`piling_front_${tag}`, sgn * L.postX, L.frontPostZ, frontOuterTopY, railingStyle !== 'none');
    }

    const mudsillGeo = makeRoundedBox(L.width - 0.02, 0.085, 0.11, 0.010, { segments: 1, smoothness: 2.5 });
    const mudsill = markNamedPart(makeMesh('dock_front_mudsill', mudsillGeo, matDamp));
    mudsill.position.set(0, 0.0425, L.runFrontZ - 0.025);
    animGroup.add(mudsill);
    mudsillGeo.dispose();

    const rearUnderY = Math.max(0.18, L.stairH - 0.34);
    const stringerPts = [
        [-0.95, rearUnderY],
        [L.landingFrontZ + 0.06, rearUnderY],
        [L.runFrontZ - 0.04, 0.02],
        [L.runFrontZ - 0.04, Math.max(0.09, L.rise - L.treadH)],
        [L.landingFrontZ, L.stairH - L.treadH - 0.008],
        [-0.95, L.stairH - L.treadH - 0.008]
    ];
    const stringerGeo = makeBeveledExtrude(stringerPts, L.stringerW, 0.008, { axis: 'x', cornerRadius: 0.010 });
    for (const [tag, xPos] of [['l', L.postX], ['c', 0], ['r', -L.postX]]) {
        const str = markNamedPart(makeMesh(`stair_stringer_${tag}`, stringerGeo, matTimber));
        str.position.set(xPos, 0, 0);
        animGroup.add(str);
    }
    stringerGeo.dispose();

    const joistGeo = makeRoundedBox(L.width - 0.12, 0.12, 0.095, 0.010, 1, 2.5);
    for (const [ji, jz] of [[1, L.landingRearZ + 0.11], [2, L.landingFrontZ - 0.06]]) {
        const joist = makeMesh(`landing_joist_${ji}`, joistGeo, matTimber);
        joist.position.set(0, L.stairH - L.treadH - 0.065, jz);
        animGroup.add(joist);
    }
    joistGeo.dispose();

    const landingPlankCount = 3;
    const landingGap = 0.012;
    const landingPlankD = (L.landingD - landingGap * (landingPlankCount - 1)) / landingPlankCount;
    const landingPlankGeo = makeRoundedBox(L.width, L.treadH, landingPlankD, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
    for (let i = 0; i < landingPlankCount; i++) {
        const pz = L.landingRearZ + landingPlankD * 0.5 + i * (landingPlankD + landingGap);
        const plank = markNamedPart(makeMesh(`landing_plank_${i + 1}`, landingPlankGeo, matPlank));
        plank.position.set(0, L.stairH - L.treadH * 0.5, pz);
        animGroup.add(plank);
    }
    landingPlankGeo.dispose();

    const treadD = L.stepRun + L.treadOverhang + 0.014;
    const treadGeo = makeRoundedBox(L.width, L.treadH, treadD, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
    const riserH = Math.max(0.06, L.rise - L.treadH + 0.012);
    const riserGeo = makeRoundedBox(L.width - 0.04, riserH, 0.036, 0.006, 1, 2.4);
    let topRiserMesh = null;

    for (let i = 0; i < L.stepCount; i++) {
        const stepTopY = (i + 1) * L.rise;
        const stepFrontZ = L.runFrontZ - i * L.stepRun;
        const treadCenterZ = stepFrontZ - L.stepRun * 0.5 + (L.treadOverhang - 0.014) * 0.5;
        const jitterY = (rand() - 0.5) * 0.003;

        const tread = markNamedPart(makeMesh(`step_tread_${i + 1}`, treadGeo, matPlank));
        tread.position.set(0, stepTopY - L.treadH * 0.5 + jitterY, treadCenterZ);
        animGroup.add(tread);

        const riser = makeMesh(`step_riser_${i + 1}`, riserGeo, matTimber);
        riser.position.set(0, stepTopY - L.treadH - riserH * 0.5 + 0.008, stepFrontZ - 0.018);
        animGroup.add(riser);
    }
    treadGeo.dispose();

    topRiserMesh = markNamedPart(makeMesh('landing_front_riser', riserGeo, matTimber));
    topRiserMesh.position.set(0, L.stairH - L.treadH - riserH * 0.5 + 0.008, L.landingFrontZ + 0.018);
    animGroup.add(topRiserMesh);
    riserGeo.dispose();

    if (topRiserMesh && riserH >= 0.085) {
        mountSurfaceDecal('pier_number_decal', topRiserMesh, matStencil, [0.30, Math.min(0.11, riserH * 0.84)], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: false
        });
    }

    const braceBotY = 0.16;
    const braceTopY = L.stairH - 0.14;
    makeStrutBetween('brace_back_l1', [L.postX, braceBotY, L.rearPostZ + 0.018], [0, braceTopY, L.rearPostZ + 0.018], 0.032, matTimber, { embed: 0.025, parent: animGroup });
    makeStrutBetween('brace_back_l2', [0, braceBotY, L.rearPostZ - 0.018], [L.postX, braceTopY, L.rearPostZ - 0.018], 0.032, matTimber, { embed: 0.025, parent: animGroup });
    makeStrutBetween('brace_back_r1', [-L.postX, braceBotY, L.rearPostZ + 0.018], [0, braceTopY, L.rearPostZ + 0.018], 0.032, matTimber, { embed: 0.025, parent: animGroup });
    makeStrutBetween('brace_back_r2', [0, braceBotY, L.rearPostZ - 0.018], [-L.postX, braceTopY, L.rearPostZ - 0.018], 0.032, matTimber, { embed: 0.025, parent: animGroup });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`brace_side_rear_${tag}`, [sgn * L.postX, braceBotY + 0.04, L.rearPostZ], [sgn * L.postX, braceTopY - 0.02, L.midPostZ], 0.030, matTimber, { embed: 0.025, parent: animGroup });
    }

    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.12, 0.075, 0.14, 0.008, 1, 2.6));
    const boltGeo = new THREE.CylinderGeometry(0.014, 0.014, 0.135, 6);
    boltGeo.rotateZ(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const brRear = makeMesh(`iron_bracket_rear_${tag}`, bracketGeo, matIron);
        brRear.position.set(sgn * L.postX, L.stairH - L.treadH - 0.08, L.rearPostZ + 0.05);
        const brFront = makeMesh(`iron_bracket_front_${tag}`, bracketGeo, matIron);
        brFront.position.set(sgn * L.postX, L.rise * 0.55, L.frontPostZ - 0.04);
        const boltMid = makeMesh(`iron_bolt_mid_${tag}`, boltGeo, matIron);
        boltMid.position.set(sgn * L.postX, evalRunY(L.midPostZ) - L.treadH - 0.09, L.midPostZ);
        animGroup.add(brRear, brFront, boltMid);
    }
    bracketGeo.dispose();
    boltGeo.dispose();

    if (railingStyle === 'rope_posts') {
        const eyeGeo = new THREE.TorusGeometry(0.030, 0.009, 6, 12);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const x = sgn * L.postX;
            const yRear = rearOuterTopY - 0.12;
            const yMid = midOuterTopY - 0.10;
            const yFront = frontOuterTopY - 0.10;

            for (const [k, zEye, yEye] of [['rear', L.rearPostZ, yRear], ['mid', L.midPostZ, yMid], ['front', L.frontPostZ, yFront]]) {
                const eye = makeMesh(`rope_eye_${k}_${tag}`, eyeGeo, matIron);
                eye.position.set(x, yEye, zEye + (k === 'rear' ? 0.075 : k === 'front' ? -0.075 : 0));
                eye.rotation.y = Math.PI * 0.5;
                animGroup.add(eye);
            }

            const ptsRearToMid = [
                [x, yRear, L.rearPostZ + 0.06],
                [x, (yRear + yMid) * 0.5 - 0.11, (L.rearPostZ + L.midPostZ) * 0.5],
                [x, yMid, L.midPostZ]
            ];
            const ropeBackGeo = makeTaperedTube(ptsRearToMid, 0.024, 14, 8);
            animGroup.add(markNamedPart(makeMesh(`rope_span_back_${tag}`, ropeBackGeo, matRope)));
            ropeBackGeo.dispose();

            const ptsMidToFront = [
                [x, yMid, L.midPostZ],
                [x, (yMid + yFront) * 0.5 - 0.12, (L.midPostZ + L.frontPostZ) * 0.5],
                [x, yFront, L.frontPostZ - 0.06]
            ];
            const ropeFrontGeo = makeTaperedTube(ptsMidToFront, 0.024, 16, 8);
            animGroup.add(markNamedPart(makeMesh(`rope_span_front_${tag}`, ropeFrontGeo, matRope)));
            ropeFrontGeo.dispose();

            const coilGeo = wrapRibbonOnSurface(L.rPost * 0.98, rearOuterTopY - 0.24, rearOuterTopY - 0.12, {
                turns: 3, thickness: 0.018, width: 0.024, profile: 'round'
            });
            const coil = makeMesh(`rope_coil_${tag}`, coilGeo, matRope);
            coil.position.set(x, 0, L.rearPostZ);
            animGroup.add(coil);
            coilGeo.dispose();
        }
        eyeGeo.dispose();
    } else if (railingStyle === 'timber_rail') {
        const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.165, 0.048, 0.165, 0.012, 1, 2.5));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const x = sgn * L.postX;
            const yRear = rearOuterTopY - 0.04;
            const yMid = midOuterTopY - 0.02;
            const yFront = frontOuterTopY - 0.02;

            for (const [k, zCap, yCap] of [['rear', L.rearPostZ, rearOuterTopY], ['mid', L.midPostZ, midOuterTopY], ['front', L.frontPostZ, frontOuterTopY]]) {
                const cap = makeMesh(`rail_post_cap_${k}_${tag}`, capGeo, matTimber);
                cap.position.set(x, yCap + 0.012, zCap);
                animGroup.add(cap);
            }

            makeStrutBetween(`handrail_top_rear_${tag}`, [x, yRear, L.rearPostZ], [x, yMid, L.midPostZ], 0.042, matPlank, { embed: 0.02, parent: animGroup });
            makeStrutBetween(`handrail_top_front_${tag}`, [x, yMid, L.midPostZ], [x, yFront, L.frontPostZ], 0.042, matPlank, { embed: 0.02, parent: animGroup });
            makeStrutBetween(`handrail_mid_rear_${tag}`, [x, yRear - 0.34, L.rearPostZ], [x, yMid - 0.34, L.midPostZ], 0.026, matTimber, { embed: 0.02, parent: animGroup });
            makeStrutBetween(`handrail_mid_front_${tag}`, [x, yMid - 0.34, L.midPostZ], [x, yFront - 0.34, L.frontPostZ], 0.026, matTimber, { embed: 0.02, parent: animGroup });
        }
        capGeo.dispose();
    }

    if (hasDockLantern) {
        const lx = L.postX;
        const lz = L.rearPostZ;
        const lanternPostTopY = Math.max(rearOuterTopY, L.stairH + L.railH) + 0.56;
        const extH = lanternPostTopY - rearOuterTopY + 0.08;
        const extGeo = makeLatheProfile([
            [0, 0], [0.056, 0], [0.048, extH - 0.02], [0.036, extH], [0, extH]
        ], 10);
        const lanternMast = markNamedPart(makeMesh('lantern_post_ext', extGeo, matTimber));
        lanternMast.position.set(lx, rearOuterTopY - 0.08, lz);
        animGroup.add(lanternMast);
        extGeo.dispose();

        const armPts = [
            [lx, lanternPostTopY - 0.08, lz],
            [lx - 0.04, lanternPostTopY + 0.06, lz + 0.14],
            [lx - 0.08, lanternPostTopY + 0.02, lz + 0.30],
            [lx - 0.08, lanternPostTopY - 0.06, lz + 0.32]
        ];
        const armGeo = makeTaperedTube(armPts, [0.018, 0.015, 0.014, 0.012], 14, 8);
        animGroup.add(markNamedPart(makeMesh('lantern_iron_arm', armGeo, matIron)));
        armGeo.dispose();

        const hangX = lx - 0.08;
        const hangY = lanternPostTopY - 0.08;
        const hangZ = lz + 0.32;

        const hoodGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0.075], [0.024, 0.068], [0.088, 0.024], [0.105, 0], [0, 0]
        ], 12));
        const hood = markNamedPart(makeMesh('lantern_hood', hoodGeo, matBrass));
        hood.position.set(hangX, hangY - 0.06, hangZ);
        animGroup.add(hood);
        hoodGeo.dispose();

        const baseGeo = makeLatheProfile([
            [0, 0], [0.074, 0], [0.082, 0.032], [0, 0.032]
        ], 12);
        const base = makeMesh('lantern_base', baseGeo, matIron);
        base.position.set(hangX, hangY - 0.25, hangZ);
        animGroup.add(base);
        baseGeo.dispose();

        const glassGeo = makeLatheProfile([
            [0, 0], [0.064, 0], [0.070, 0.155], [0, 0.155]
        ], 12);
        const glass = makeMesh('lantern_glass', glassGeo, matGlass, false);
        glass.position.set(hangX, hangY - 0.218, hangZ);
        animGroup.add(glass);
        glassGeo.dispose();

        const flameGeo = makeLatheProfile([
            [0, 0], [0.026, 0.022], [0.028, 0.055], [0.012, 0.095], [0, 0.115]
        ], 10);
        const flame = markNamedPart(makeMesh('lantern_flame_core', flameGeo, matGlow, false));
        flame.position.set(hangX, hangY - 0.20, hangZ);
        animGroup.add(flame);
        flameGeo.dispose();
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall', 'modular_floor'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall', 'modular_floor'] });
    addSocket('front_entry', animGroup, [0, 0, 1.0], [0, 0, 0], { accepts: ['modular_floor', 'prop_small'] });
    addSocket('exit_port', animGroup, [0, L.stairH, -1.0], [0, Math.PI, 0], { accepts: ['modular_floor', 'modular_wall'] });

    addCollider({
        name: 'col_dock_landing',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.stairH * 0.5, (L.landingRearZ + L.landingFrontZ) * 0.5],
        halfExtents: [1.0, L.stairH * 0.5, L.landingD * 0.5],
        layer: 'architecture'
    });
    const rampLen = Math.hypot(L.runSpan, L.stairH);
    addCollider({
        name: 'col_dock_stair_ramp',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.stairH * 0.5 - 0.06, (L.landingFrontZ + L.runFrontZ) * 0.5],
        rot: [L.slopeAngle, 0, 0],
        halfExtents: [1.0, 0.14, rampLen * 0.5],
        layer: 'architecture'
    });
    if (railingStyle !== 'none') {
        for (const sgn of [-1, 1]) {
            addCollider({
                name: `col_dock_rail_${sgn > 0 ? 'l' : 'r'}`,
                type: 'box',
                parentNode: animGroup,
                center: [sgn * L.postX, L.stairH * 0.5 + L.railH * 0.5, 0],
                halfExtents: [0.09, (L.stairH + L.railH) * 0.5, 0.96],
                layer: 'architecture'
            });
        }
    }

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