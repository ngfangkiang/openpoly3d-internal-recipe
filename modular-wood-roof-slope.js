// Asset: modular_wood_roof_slope | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2m-grid-locked pitched timber roof slope with staggered cedar shingles, exposed trusses, iron hardware, and optional eave gutter & lantern.

export const meta = {
    id: 'modular_wood_roof_slope',
    name: 'Modular Wood Roof Slope',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_roof', 'pitch_slope', 'eave_gutter'],
    sceneTags: ['roof', 'wood', 'shingle', 'modular', 'building', 'cottage', 'timber', 'slope'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'warm_cedar', options: ['warm_cedar', 'weathered_pine', 'mossy_shingle', 'slate_timber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        roofPitch: { type: 'number', group: 'proportion', default: 1.2, min: 0.8, max: 1.6, step: 0.2 },
        shingleRows: { type: 'integer', group: 'structure', default: 6, min: 4, max: 8, step: 1 },
        hasGutterAndLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Warm Cedar Eave', values: { colorway: 'warm_cedar', accentColor: '', roofPitch: 1.2, shingleRows: 6, hasGutterAndLantern: true, nightMode: false } },
        compact_min: { label: 'Low Bare Pine Slope', values: { colorway: 'weathered_pine', accentColor: '', roofPitch: 0.8, shingleRows: 4, hasGutterAndLantern: false, nightMode: false } },
        grand_max: { label: 'Steep Alpine Cedar', values: { colorway: 'warm_cedar', accentColor: '', roofPitch: 1.6, shingleRows: 8, hasGutterAndLantern: true, nightMode: false } },
        night_or_state: { label: 'Lantern Lit Slate', values: { colorway: 'slate_timber', accentColor: '#FF9E2C', roofPitch: 1.2, shingleRows: 7, hasGutterAndLantern: true, nightMode: true } },
        alt_silhouette: { label: 'Mossy Cottage Slope', values: { colorway: 'mossy_shingle', accentColor: '#76C96E', roofPitch: 1.4, shingleRows: 5, hasGutterAndLantern: false, nightMode: false } }
    },
    relatedAssets: ['modular_wood_roof_ridge', 'modular_wood_roof_corner', 'modular_timber_wall_window', 'modular_cottage_door_wall'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeLatheProfile, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['warm_cedar', 'weathered_pine', 'mossy_shingle', 'slate_timber'], 'warm_cedar');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const roofPitch = clamp(options.roofPitch, 0.8, 1.6, 1.2);
    const shingleRows = clampInt(options.shingleRows, 4, 8, 6);
    const hasGutterAndLantern = options.hasGutterAndLantern !== undefined ? Boolean(options.hasGutterAndLantern) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, roofPitch, shingleRows, hasGutterAndLantern, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        warm_cedar: { shingle: '#9C6138', shingleAlt: '#824D2A', timber: '#6E4726', trim: '#56361D', iron: '#383F48', brass: '#D4A24C', flame: '#FF9E2C' },
        weathered_pine: { shingle: '#8E785E', shingleAlt: '#77634C', timber: '#63513E', trim: '#4D3E30', iron: '#3E454F', brass: '#C49A52', flame: '#FFB347' },
        mossy_shingle: { shingle: '#667554', shingleAlt: '#526243', timber: '#5B4530', trim: '#433324', iron: '#333A42', brass: '#BFA054', flame: '#76C96E' },
        slate_timber: { shingle: '#56606E', shingleAlt: '#454E5B', timber: '#583E2B', trim: '#3D2B1E', iron: '#2F353E', brass: '#D4A24C', flame: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.warm_cedar;
    const flameHex = resolveHex(accentColor, pal.flame);

    const slopeRunZ = 2.0;
    const eaveBaseY = 0.16;
    const slopeLen = Math.hypot(slopeRunZ, roofPitch);
    const slopeAngle = Math.atan2(roofPitch, slopeRunZ);

    const L = strictLayout({
        roofW: 2.0,
        roofD: slopeRunZ,
        roofPitch,
        eaveBaseY,
        roofTopY: eaveBaseY + roofPitch + 0.14,
        slopeLen,
        slopeAngle,
        deckThick: 0.064,
        plateH: 0.16,
        plateD: 0.18,
        ridgeH: 0.18,
        ridgeD: 0.16,
        rafterW: 0.092,
        rafterH: 0.115,
        fasciaH: 0.155,
        fasciaD: 0.048,
        shingleRows,
        shingleThick: 0.028,
        hasGutterAndLantern: hasGutterAndLantern ? 1 : 0
    });

    const evalSlopeY = (z) => L.eaveBaseY + ((1.0 - z) * 0.5) * L.roofPitch;
    const normY = Math.cos(L.slopeAngle);
    const normZ = Math.sin(L.slopeAngle);

    const aoRange = [0, L.roofTopY];
    const matShingle = makeMat('mat_roof_shingle', 'wood_natural', {
        color: pal.shingle, roughness: 0.78, metalness: 0.02,
        microTexture: true, microKind: 'roof_tiles', weathering: roleProfile.weatheringPreset, aoYRange: aoRange
    });
    const matShingleAlt = makeMat('mat_roof_shingle_alt', 'wood_natural', {
        color: pal.shingleAlt, roughness: 0.80, metalness: 0.02,
        microTexture: true, microKind: 'roof_tiles', weathering: roleProfile.weatheringPreset, aoYRange: aoRange
    });
    const matTimber = makeMat('mat_roof_timber', 'wood_natural', {
        color: pal.timber, roughness: 0.72, metalness: 0.03,
        microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset, aoYRange: aoRange
    });
    const matTrim = makeMat('mat_roof_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.68, metalness: 0.04,
        microTexture: true, microKind: 'wood', aoYRange: aoRange
    });
    const matIron = makeMat('mat_roof_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_roof_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.25, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: '#DDF2FF', roughness: 0.12, metalness: 0.10,
        transparent: true, opacity: 0.44, depthWrite: false, side: THREE.FrontSide
    });
    const matFlame = makeMat('mat_lantern_flame', 'emissive_core', {
        color: flameHex, roughness: 0.14, metalness: 0.05,
        emissive: flameHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: flameHex, dayEmissiveIntensity: 0.28,
        nightEmissive: flameHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const guildDecalMat = makeCanvasDecal('decal_roof_guild_mark', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#3B2314';
        ctx.beginPath();
        ctx.roundRect(14, 14, w - 28, h - 28, 16);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.stroke();
        ctx.strokeStyle = '#F2D08B';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(w * 0.24, h * 0.64);
        ctx.lineTo(w * 0.50, h * 0.26);
        ctx.lineTo(w * 0.76, h * 0.64);
        ctx.stroke();
        ctx.fillStyle = '#F2D08B';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('2M', w * 0.50, h * 0.74, w * 0.68);
    }, { width: 256, height: 128, roughness: 0.58, metalness: 0.12, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.warm_cedar;
        const f = rHex(applied.accentColor, p.flame);
        if (matByName.mat_roof_shingle) matByName.mat_roof_shingle.color.set(p.shingle);
        if (matByName.mat_roof_shingle_alt) matByName.mat_roof_shingle_alt.color.set(p.shingleAlt);
        if (matByName.mat_roof_timber) matByName.mat_roof_timber.color.set(p.timber);
        if (matByName.mat_roof_trim) matByName.mat_roof_trim.color.set(p.trim);
        if (matByName.mat_roof_iron) matByName.mat_roof_iron.color.set(p.iron);
        if (matByName.mat_roof_brass) matByName.mat_roof_brass.color.set(p.brass);
        if (matByName.mat_lantern_flame) {
            matByName.mat_lantern_flame.color.set(f);
            setDayEmissive(matByName.mat_lantern_flame, f, 0.28);
            setNightEmissive(matByName.mat_lantern_flame, f, 1.55);
        }
    });

    // 1. Primary Structural Framing (strictly 2.000m wide with flatAxes: ['x'] for seamless tiling)
    const deckMidY = L.eaveBaseY + L.roofPitch * 0.5;
    const deckGeo = makeRoundedBox(L.roofW, L.deckThick, L.slopeLen + 0.04, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
    const deckMesh = markNamedPart(makeMesh('roof_deck_slab', deckGeo, matTimber));
    deckMesh.position.set(0, deckMidY + normY * (L.deckThick * 0.5), normZ * (L.deckThick * 0.5));
    deckMesh.rotation.x = L.slopeAngle;
    animGroup.add(deckMesh);

    const wallPlateGeo = makeRoundedBox(L.roofW, L.plateH, L.plateD, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
    const wallPlate = markNamedPart(makeMesh('eave_wall_plate', wallPlateGeo, matTimber));
    wallPlate.position.set(0, L.plateH * 0.5, 0.84);
    animGroup.add(wallPlate);

    const ridgeBeamGeo = makeRoundedBox(L.roofW, L.ridgeH, L.ridgeD, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
    const ridgeBeam = markNamedPart(makeMesh('ridge_beam', ridgeBeamGeo, matTimber));
    ridgeBeam.position.set(0, evalSlopeY(-0.88) - L.ridgeH * 0.36, -0.88);
    animGroup.add(ridgeBeam);

    const purlinGeo = makeRoundedBox(L.roofW, 0.092, 0.092, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
    for (const [pi, pz] of [[1, 0.26], [2, -0.34]]) {
        const purlin = markNamedPart(makeMesh(`roof_purlin_${pi}`, purlinGeo, matTrim));
        purlin.position.set(0, evalSlopeY(pz) - normY * 0.045, pz - normZ * 0.045);
        purlin.rotation.x = L.slopeAngle;
        animGroup.add(purlin);
    }
    purlinGeo.dispose();

    const rafterXList = [-0.82, -0.28, 0.28, 0.82];
    const rafterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rafterW, L.rafterH, L.slopeLen + 0.06, 0.012, 1, 2.5));
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rafterW + 0.024, 0.072, 0.14, 0.008, 1, 2.6));
    for (let i = 0; i < rafterXList.length; i++) {
        const rx = rafterXList[i];
        const rafter = markNamedPart(makeMesh(`roof_rafter_${i + 1}`, rafterGeo, matTimber));
        rafter.position.set(rx, deckMidY - normY * (L.rafterH * 0.44), -normZ * (L.rafterH * 0.44));
        rafter.rotation.x = L.slopeAngle;
        animGroup.add(rafter);

        const bracket = makeMesh(`rafter_iron_bracket_${i + 1}`, bracketGeo, matIron);
        bracket.position.set(rx, L.plateH - 0.01, 0.84);
        animGroup.add(bracket);
    }
    rafterGeo.dispose();
    bracketGeo.dispose();

    for (const [tag, sgn] of [['l', 1], ['r', -1]]) {
        makeStrutBetween(
            `underside_knee_brace_${tag}`,
            [sgn * 0.82, L.plateH * 0.55, 0.82],
            [sgn * 0.82, evalSlopeY(0.26) - 0.04, 0.26],
            [0.036, 0.036],
            matTrim,
            { embed: 0.018, radialSeg: 8, parent: animGroup }
        );
    }

    // 2. Sculpted Front Fascia & Upper Ridge Cap
    const fasciaGeo = makeRoundedBox(L.roofW, L.fasciaH, L.fasciaD, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
    const fascia = markNamedPart(makeMesh('eave_fascia_board', fasciaGeo, matTrim));
    fascia.position.set(0, L.eaveBaseY + 0.015, 0.992);
    animGroup.add(fascia);

    const ridgeCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.roofW, 0.115, 0.185, 0.018, { segments: 2, smoothness: 2.4, flatAxes: ['x'] }));
    const ridgeCap = markNamedPart(makeMesh('ridge_cap_beam', ridgeCapGeo, matTrim));
    ridgeCap.position.set(0, evalSlopeY(-0.92) + L.deckThick + 0.048, -0.92);
    animGroup.add(ridgeCap);

    mountSurfaceDecal('decal_ridge_guild_crest', ridgeCap, guildDecalMat, [0.22, 0.09], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088, 0.132, 0.204, 0.010, 1, 2.7));
    const rBolt = 0.014;
    const boltGeo = new THREE.CylinderGeometry(rBolt, rBolt, 0.022, 8);
    for (const [si, sx] of [[1, -0.56], [2, 0.56]]) {
        const strap = makeMesh(`ridge_iron_strap_${si}`, strapGeo, matIron);
        strap.position.set(sx, ridgeCap.position.y + 0.002, ridgeCap.position.z);
        animGroup.add(strap);

        const bolt = makeMesh(`ridge_strap_bolt_${si}`, boltGeo, matBrass);
        bolt.position.set(sx, ridgeCap.position.y + 0.072, ridgeCap.position.z);
        animGroup.add(bolt);
    }
    strapGeo.dispose();
    boltGeo.dispose();

    // 3. Staggered Overlapping Wood Shingle Courses (inset within |x| <= 0.994m for zero tiling Z-fighting)
    const colsPerRow = 4;
    const usableW = 1.984;
    const stepS = (L.slopeLen - 0.10) / L.shingleRows;
    const shingleLen = stepS * 1.18;
    const shingleLapTilt = L.slopeAngle - 0.058;

    for (let r = 0; r < L.shingleRows; r++) {
        const rowS = 0.09 + (r + 0.5) * stepS;
        const fracFromEave = rowS / L.slopeLen;
        const baseZ = 1.0 - fracFromEave * L.roofD;
        const baseY = evalSlopeY(baseZ);
        const staggerShift = (r % 2 === 0 ? 0.0 : 0.06);

        for (let c = 0; c < colsPerRow; c++) {
            const cellW = usableW / colsPerRow;
            const rawX = -usableW * 0.5 + (c + 0.5) * cellW + (c === 0 || c === colsPerRow - 1 ? 0 : staggerShift * (c % 2 === 0 ? 1 : -1));
            const plankW = cellW - 0.016 - rand() * 0.008;
            const clampedX = clamp(rawX, -0.994 + plankW * 0.5, 0.994 - plankW * 0.5, rawX);
            const thickJitter = L.shingleThick + (rand() - 0.5) * 0.005;
            const normalLift = L.deckThick + thickJitter * 0.42 + (r % 2) * 0.002;

            const sGeo = makeRoundedBox(plankW, thickJitter, shingleLen, 0.008, 1, 2.4);
            const useAlt = ((r + c) % 3 === 0) || (rand() > 0.62);
            const shingle = makeMesh(`shingle_r${r + 1}_c${c + 1}`, sGeo, useAlt ? matShingleAlt : matShingle);
            shingle.position.set(
                clampedX,
                baseY + normY * normalLift,
                baseZ + normZ * normalLift
            );
            shingle.rotation.set(
                shingleLapTilt + (rand() - 0.5) * 0.022,
                (rand() - 0.5) * 0.016,
                (rand() - 0.5) * 0.018
            );
            animGroup.add(shingle);
            sGeo.dispose();
        }
    }

    // 4. Optional Eave Rain Gutter & Asymmetric Hanging Lantern
    if (hasGutterAndLantern) {
        const gutterZ = 1.045;
        const gutterY = L.eaveBaseY - 0.032;

        const gutterBot = markNamedPart(makeMesh(
            'eave_gutter_bottom',
            makeRoundedBox(L.roofW, 0.024, 0.088, 0.006, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
            matIron
        ));
        gutterBot.position.set(0, gutterY, gutterZ);

        const gutterFront = makeMesh(
            'eave_gutter_front_lip',
            makeRoundedBox(L.roofW, 0.068, 0.020, 0.006, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
            matIron
        );
        gutterFront.position.set(0, gutterY + 0.036, gutterZ + 0.036);

        const gutterBack = makeMesh(
            'eave_gutter_back_lip',
            makeRoundedBox(L.roofW, 0.078, 0.020, 0.006, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
            matIron
        );
        gutterBack.position.set(0, gutterY + 0.041, gutterZ - 0.036);
        animGroup.add(gutterBot, gutterFront, gutterBack);

        const hangerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036, 0.095, 0.115, 0.006, 1, 2.6));
        for (const [hi, hx] of [[1, -0.78], [2, 0.0], [3, 0.78]]) {
            const hanger = makeMesh(`gutter_iron_hanger_${hi}`, hangerGeo, matIron);
            hanger.position.set(hx, gutterY + 0.032, gutterZ - 0.014);
            animGroup.add(hanger);
        }
        hangerGeo.dispose();

        // Asymmetric hanging cottage eave lantern at x = +0.58
        const lx = 0.58;
        const armBar = markNamedPart(makeMesh('lantern_arm_bracket', makeRoundedBox(0.032, 0.032, 0.24, 0.006, 1, 2.6), matIron));
        armBar.position.set(lx, L.eaveBaseY + 0.018, 1.11);
        animGroup.add(armBar);

        makeStrutBetween(
            'lantern_arm_brace',
            [lx, L.eaveBaseY - 0.055, 1.01],
            [lx, L.eaveBaseY + 0.015, 1.19],
            [0.012, 0.012],
            matIron,
            { embed: 0.012, radialSeg: 6, parent: animGroup }
        );

        const rChain = 0.016;
        const chainRing = makeMesh('lantern_chain_ring', new THREE.TorusGeometry(rChain, 0.005, 6, 12), matBrass);
        chainRing.position.set(lx, L.eaveBaseY - 0.005, 1.21);
        animGroup.add(chainRing);

        const rLantern = 0.062;
        const lanternCapGeo = makeLatheProfile([
            [0, 0.088], [0.018, 0.072], [0.068, 0.022], [0.074, 0.0], [0, 0.0]
        ], 12);
        const lanternCap = markNamedPart(makeMesh('lantern_roof_cap', lanternCapGeo, matBrass));
        lanternCap.position.set(lx, L.eaveBaseY - 0.095, 1.21);
        animGroup.add(lanternCap);
        lanternCapGeo.dispose();

        const lanternGlass = markNamedPart(makeMesh(
            'lantern_glass_body',
            makeRoundedBox(rLantern * 1.48, 0.115, rLantern * 1.48, 0.014, 1, 2.4),
            matGlass,
            false
        ));
        lanternGlass.position.set(lx, L.eaveBaseY - 0.152, 1.21);
        animGroup.add(lanternGlass);

        const lanternFlame = markNamedPart(makeMesh(
            'lantern_flame_core',
            makeFaceted(new THREE.OctahedronGeometry(0.026, 0)),
            matFlame,
            false
        ));
        lanternFlame.position.set(lx, L.eaveBaseY - 0.156, 1.21);
        animGroup.add(lanternFlame);

        const lanternBase = makeMesh(
            'lantern_base_cup',
            makeRoundedBox(rLantern * 1.65, 0.026, rLantern * 1.65, 0.008, 1, 2.5),
            matIron
        );
        lanternBase.position.set(lx, L.eaveBaseY - 0.214, 1.21);
        animGroup.add(lanternBase);
    }

    // 5. Modular 2m Snap Sockets & OBB Pitched Roof Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('roof_mount', animGroup, [0, evalSlopeY(0) + L.deckThick + L.shingleThick + 0.02, 0], [0, 0, 0], { accepts: ['prop_small'] });

    addCollider({
        name: 'col_roof_slope_obb',
        type: 'box',
        parentNode: animGroup,
        center: [0, deckMidY + normY * 0.04, normZ * 0.04],
        rot: [L.slopeAngle, 0, 0],
        halfExtents: [1.0, 0.09, L.slopeLen * 0.52],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_roof_eave_plate',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.plateH * 0.5, 0.84],
        rot: [0, 0, 0],
        halfExtents: [1.0, L.plateH * 0.5, L.plateD * 0.5],
        layer: 'architecture'
    });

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