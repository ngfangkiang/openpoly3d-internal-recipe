// Asset: canned_food_stack | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Vinyl-chibi stylized pantry canned food pyramid with optional recessed wooden tray & hinged peeled-lid open hero can.
export const meta = {
    id: 'canned_food_stack',
    name: 'Canned Food Stack',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food', 'stackable_supply'],
    sceneTags: ['canned_food', 'tin_can', 'food', 'pantry', 'survival', 'rations', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        flavorTheme: { type: 'select', group: 'style', default: 'tomato_soup', options: ['tomato_soup', 'golden_corn', 'ocean_tuna'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tierCount: { type: 'number', group: 'proportion', default: 2, min: 1, max: 3, step: 1 },
        hasOpenTopCan: { type: 'boolean', group: 'structure', default: true },
        hasWoodenTray: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Tomato Pantry Stack', values: { flavorTheme: 'tomato_soup', accentColor: '', tierCount: 2, hasOpenTopCan: true, hasWoodenTray: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Sealed Tuna Trio', values: { flavorTheme: 'ocean_tuna', accentColor: '', tierCount: 1, hasOpenTopCan: false, hasWoodenTray: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Harvest Pyramid', values: { flavorTheme: 'golden_corn', accentColor: '', tierCount: 3, hasOpenTopCan: true, hasWoodenTray: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Campfire Ration Stack', values: { flavorTheme: 'tomato_soup', accentColor: '#FF9E2C', tierCount: 2, hasOpenTopCan: true, hasWoodenTray: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Tall Sealed Reserve', values: { flavorTheme: 'golden_corn', accentColor: '#3B8C5A', tierCount: 3, hasOpenTopCan: false, hasWoodenTray: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['ration_crate_bundle', 'artisan_bread_basket', 'camp_stove_kettle', 'glass_jam_jar_trio'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        makeGroup, makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeRecessedPanel,
        makeTaperedTube, makeSmoothBlob, makeCurvedPatch, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart, makeOffsetGroup,
        mountPivotAtLocal, inferPropVfxRoleProfile, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const flavorTheme = pick(options.flavorTheme, ['tomato_soup', 'golden_corn', 'ocean_tuna'], 'tomato_soup');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tierCount = clampInt(options.tierCount, 1, 3, 2);
    const hasOpenTopCan = options.hasOpenTopCan !== undefined ? Boolean(options.hasOpenTopCan) : true;
    const hasWoodenTray = options.hasWoodenTray !== undefined ? Boolean(options.hasWoodenTray) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ flavorTheme, accentColor, tierCount, hasOpenTopCan, hasWoodenTray, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const THEMES = {
        tomato_soup: {
            labelMain: '#C93B4B', labelBand: '#FFF6E5', labelTrim: '#D4A24C',
            sauce: '#B8292F', chunk: '#E0483E', garnish: '#3B8C5A',
            title: 'TOMATO', subtitle: 'RICH STEW', badge: 'EST. 1954'
        },
        golden_corn: {
            labelMain: '#D99B26', labelBand: '#FFF6E5', labelTrim: '#3B8C5A',
            sauce: '#E6B83A', chunk: '#F5D24C', garnish: '#FFF6E5',
            title: 'SWEET CORN', subtitle: 'FARM PICK', badge: 'GRADE A'
        },
        ocean_tuna: {
            labelMain: '#2F6FD6', labelBand: '#EEF5FB', labelTrim: '#D4A24C',
            sauce: '#D98E73', chunk: '#F0A890', garnish: '#56A846',
            title: 'SEA TUNA', subtitle: 'WILD CATCH', badge: 'OMEGA 3'
        }
    };
    const theme = THEMES[flavorTheme] || THEMES.tomato_soup;
    const labelHex = resolveHex(accentColor, theme.labelMain);

    const rCan = 0.064 * S;
    const rRim = 0.069 * S;
    const rLabel = 0.068 * S;
    const canH = 0.132 * S;
    const dSpacing = rRim * 2 + 0.012 * S;
    const triH = dSpacing * Math.sqrt(3) * 0.5;
    const trayH = 0.044 * S;
    const trayWall = 0.014 * S;
    const trayRecess = 0.026 * S;
    const baseTopY = hasWoodenTray ? (trayH - trayRecess - 0.002 * S) : 0;

    const baseHalfW = tierCount === 3 ? (dSpacing + rRim) : (dSpacing * 0.5 + rRim);
    const baseHalfD = tierCount === 3 ? (dSpacing * 0.56 + rRim) : (triH * 0.67 + rRim);
    const trayInnerW = baseHalfW * 2 + 0.036 * S;
    const trayInnerD = baseHalfD * 2 + 0.036 * S;
    const trayW = trayInnerW + trayWall * 2;
    const trayD = trayInnerD + trayWall * 2;
    const totalStackH = baseTopY + tierCount * canH - Math.max(0, tierCount - 1) * 0.004 * S;

    const L = strictLayout({
        S, rCan, rRim, rLabel, canH, dSpacing, triH,
        trayH, trayWall, trayRecess, trayW, trayD, trayInnerW, trayInnerD,
        baseTopY, totalStackH, centerY: totalStackH * 0.5,
        rTab: 0.016 * S, rRivet: 0.006 * S, tierCount, hasOpenTopCan, hasWoodenTray
    });

    const matTin = makeMat('mat_can_tin', 'metal_hardware', {
        color: '#C2CDD8', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal', weathering: roleProfile.weatheringPreset
    });
    const matTinDark = makeMat('mat_can_tin_inner', 'metal_hardware', {
        color: '#8E99A8', roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
    });
    const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matLabelMain = makeMat('mat_label_primary', 'primary_surface', {
        color: labelHex, roughness: 0.74, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matLabelBand = makeMat('mat_label_band', 'secondary_trim', {
        color: theme.labelBand, roughness: 0.70, metalness: 0.02
    });
    const matLabelTrim = makeMat('mat_label_trim', 'cloth_accent', {
        color: theme.labelTrim, roughness: 0.54, metalness: 0.14
    });
    const matTrayWood = makeMat('mat_tray_wood', 'wood_natural', {
        color: '#9C6B3F', roughness: 0.78, metalness: 0.02, microKind: 'wood', aoMode: 'warm'
    });
    const matTrayDark = makeMat('mat_tray_dark_wood', 'wood_natural', {
        color: '#6E4726', roughness: 0.82, metalness: 0.02, microKind: 'wood', aoMode: 'warm'
    });
    const matSauce = makeMat('mat_food_sauce', 'organic_skin', {
        color: theme.sauce, roughness: 0.14, metalness: 0.06, aoMode: 'warm',
        emissive: theme.sauce, emissiveIntensity: nightMode ? 0.22 : 0.0,
        dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
        nightEmissive: theme.sauce, nightEmissiveIntensity: 0.22
    });
    const matChunk = makeMat('mat_food_chunk', 'organic_skin', {
        color: theme.chunk, roughness: 0.42, metalness: 0.04, aoMode: 'warm'
    });
    const matGarnish = makeMat('mat_food_garnish', 'organic_skin', {
        color: theme.garnish, roughness: 0.48, metalness: 0.02, aoMode: 'warm'
    });
    const matRationBeacon = makeMat('mat_ration_beacon', 'emissive_core', {
        color: '#FF9E2C', roughness: 0.16, metalness: 0.10,
        emissive: '#FF9E2C', emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.18,
        nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matFrontDecal = makeCanvasDecal('decal_can_front', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = theme.labelBand;
        ctx.beginPath();
        ctx.roundRect(14, 14, w - 28, h - 28, 22);
        ctx.fill();
        ctx.lineWidth = 8;
        ctx.strokeStyle = theme.labelTrim;
        ctx.stroke();

        ctx.fillStyle = labelHex;
        ctx.beginPath();
        ctx.roundRect(26, 26, w - 52, h * 0.42, 12);
        ctx.fill();

        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(theme.title, w * 0.5, h * 0.30, w - 72);

        ctx.fillStyle = theme.chunk;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.64, 26, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = theme.garnish;
        ctx.beginPath();
        ctx.ellipse(w * 0.5 + 14, h * 0.55, 14, 7, -0.5, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#3A414A';
        ctx.font = 'bold 22px sans-serif';
        ctx.fillText(theme.subtitle, w * 0.5, h * 0.84, w - 76);
    }, { width: 256, height: 256, roughness: 0.72, metalness: 0.0, alphaTest: 0.35, transparent: true });

    const matBackDecal = makeCanvasDecal('decal_can_back', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.roundRect(16, 20, w - 32, h - 40, 14);
        ctx.fill();
        ctx.strokeStyle = '#3A414A';
        ctx.lineWidth = 6;
        ctx.stroke();

        ctx.fillStyle = '#3A414A';
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('NUTRITION', w * 0.5, 58, w - 56);
        for (let r = 0; r < 4; r++) {
            ctx.fillRect(38, 80 + r * 24, w - 76, 6);
        }
        for (let b = 0; b < 11; b++) {
            ctx.fillRect(42 + b * 16, 186, (b % 3 === 0 ? 8 : 4), 34);
        }
    }, { width: 256, height: 256, roughness: 0.74, metalness: 0.0, alphaTest: 0.35, transparent: true });

    const matTrayPlaqueDecal = makeCanvasDecal('decal_tray_plaque', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#2E333B';
        ctx.beginPath();
        ctx.roundRect(8, 8, w - 16, h - 16, 14);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 40px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('PANTRY RATIONS', w * 0.5, h * 0.52, w - 44);
    }, { width: 512, height: 128, roughness: 0.58, metalness: 0.12, alphaTest: 0.35, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const th = THEMES[applied.flavorTheme] || THEMES.tomato_soup;
        const mainHex = rHex(applied.accentColor, th.labelMain);
        const beaconHex = rHex(applied.accentColor, '#FF9E2C');
        if (matByName.mat_label_primary) matByName.mat_label_primary.color.set(mainHex);
        if (matByName.mat_label_band) matByName.mat_label_band.color.set(th.labelBand);
        if (matByName.mat_label_trim) matByName.mat_label_trim.color.set(th.labelTrim);
        if (matByName.mat_food_sauce) {
            matByName.mat_food_sauce.color.set(th.sauce);
            setDayEmissive(matByName.mat_food_sauce, '#000000', 0.0);
            setNightEmissive(matByName.mat_food_sauce, th.sauce, 0.22);
        }
        if (matByName.mat_food_chunk) matByName.mat_food_chunk.color.set(th.chunk);
        if (matByName.mat_food_garnish) matByName.mat_food_garnish.color.set(th.garnish);
        if (matByName.mat_ration_beacon) {
            matByName.mat_ration_beacon.color.set(beaconHex);
            setDayEmissive(matByName.mat_ration_beacon, beaconHex, 0.18);
            setNightEmissive(matByName.mat_ration_beacon, beaconHex, 1.45);
        }
    });

    const zOff3 = L.tierCount === 3 ? (0.04 * L.S) : 0;
    const canSpecs = [];
    if (L.tierCount === 1) {
        canSpecs.push(
            { x: -L.dSpacing * 0.5, y: L.baseTopY, z: L.triH / 3, yaw: 0.16, tier: 0 },
            { x: L.dSpacing * 0.5, y: L.baseTopY, z: L.triH / 3, yaw: -0.18, tier: 0, hero: true },
            { x: 0, y: L.baseTopY, z: -L.triH * 2 / 3, yaw: Math.PI + 0.12, tier: 0, back: true }
        );
    } else if (L.tierCount === 2) {
        canSpecs.push(
            { x: -L.dSpacing * 0.5, y: L.baseTopY, z: L.triH / 3, yaw: 0.18, tier: 0 },
            { x: L.dSpacing * 0.5, y: L.baseTopY, z: L.triH / 3, yaw: -0.22, tier: 0 },
            { x: 0, y: L.baseTopY, z: -L.triH * 2 / 3, yaw: Math.PI - 0.14, tier: 0, back: true },
            { x: 0, y: L.baseTopY + L.canH - 0.004 * L.S, z: 0, yaw: 0.06, tier: 1, hero: true }
        );
    } else {
        const y1 = L.baseTopY + L.canH - 0.004 * L.S;
        const y2 = y1 + L.canH - 0.004 * L.S;
        canSpecs.push(
            { x: -L.dSpacing, y: L.baseTopY, z: zOff3, yaw: 0.24, tier: 0 },
            { x: 0, y: L.baseTopY, z: zOff3, yaw: -0.08, tier: 0 },
            { x: L.dSpacing, y: L.baseTopY, z: zOff3, yaw: -0.22, tier: 0 },
            { x: 0, y: L.baseTopY, z: zOff3 - L.dSpacing * 1.03, yaw: Math.PI + 0.10, tier: 0, back: true },
            { x: -L.dSpacing * 0.5, y: y1, z: zOff3, yaw: 0.14, tier: 1 },
            { x: L.dSpacing * 0.5, y: y1, z: zOff3, yaw: -0.16, tier: 1 },
            { x: 0, y: y2, z: zOff3, yaw: 0.04, tier: 2, hero: true }
        );
    }

    if (L.hasWoodenTray) {
        const trayCenterZ = L.tierCount === 3 ? (zOff3 - L.dSpacing * 0.515) : (-L.triH / 6);
        const trayGeo = bakeConvexEdgeHighlight(
            makeRecessedPanel(L.trayW, L.trayH, L.trayD, L.trayWall, L.trayRecess, 0.006 * L.S, { upAxis: '+y' })
        );
        const trayMesh = markNamedPart(makeMesh('pantry_wooden_tray', trayGeo, matTrayWood));
        trayMesh.position.set(0, L.trayH * 0.5, trayCenterZ);
        animGroup.add(trayMesh);
        trayGeo.dispose();

        const slatGeo = makeRoundedBox(L.trayW - L.trayWall * 1.6, 0.006 * L.S, L.trayD - L.trayWall * 1.6, 0.002 * L.S, 1, 2.2);
        const slatMesh = makeMesh('tray_inner_liner', slatGeo, matTrayDark);
        slatMesh.position.set(0, L.trayH - L.trayRecess - 0.003 * L.S, trayCenterZ);
        animGroup.add(slatMesh);
        slatGeo.dispose();

        const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * L.S, L.trayH * 0.86, 0.026 * L.S, 0.004 * L.S, 1, 2.3));
        const corners = [
            [-1, -1], [1, -1], [-1, 1], [1, 1]
        ];
        for (const [ci, [sx, sz]] of corners.entries()) {
            const br = makeMesh(`tray_corner_bracket_${ci + 1}`, bracketGeo, matBrass);
            br.position.set(sx * (L.trayW * 0.5 - 0.009 * L.S), L.trayH * 0.5, trayCenterZ + sz * (L.trayD * 0.5 - 0.009 * L.S));
            animGroup.add(br);
        }
        bracketGeo.dispose();

        for (const [hi, sx] of [-1, 1].entries()) {
            const hPts = [
                [sx * (L.trayW * 0.5 - 0.006 * L.S), L.trayH * 0.56, trayCenterZ - 0.042 * L.S],
                [sx * (L.trayW * 0.5 + 0.018 * L.S), L.trayH * 0.58, trayCenterZ - 0.028 * L.S],
                [sx * (L.trayW * 0.5 + 0.018 * L.S), L.trayH * 0.58, trayCenterZ + 0.028 * L.S],
                [sx * (L.trayW * 0.5 - 0.006 * L.S), L.trayH * 0.56, trayCenterZ + 0.042 * L.S]
            ];
            const hGeo = makeTaperedTube(hPts, 0.0065 * L.S, 10, 6);
            animGroup.add(makeMesh(`tray_side_handle_${hi + 1}`, hGeo, matBrass));
            hGeo.dispose();
        }

        const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * L.S, 0.028 * L.S, 0.008 * L.S, 0.003 * L.S, 1, 2.3));
        const plaqueMesh = markNamedPart(makeMesh('tray_front_plaque', plaqueGeo, matBrass));
        plaqueMesh.position.set(-0.014 * L.S, L.trayH * 0.52, trayCenterZ + L.trayD * 0.5 + 0.003 * L.S);
        animGroup.add(plaqueMesh);
        plaqueGeo.dispose();
        mountSurfaceDecal('tray_plaque_text', plaqueMesh, matTrayPlaqueDecal, [0.104 * L.S, 0.024 * L.S], {
            face: '+z', shape: 'rect', surfaceOffset: 0.0045
        });

        const bezelGeo = makeLatheProfile([
            [0, 0], [0.011 * L.S, 0], [0.011 * L.S, 0.007 * L.S], [0.008 * L.S, 0.009 * L.S], [0, 0.009 * L.S]
        ], 10);
        const bezelMesh = makeMesh('tray_ration_bezel', bezelGeo, matBrass);
        bezelMesh.rotation.x = Math.PI * 0.5;
        bezelMesh.position.set(0.062 * L.S, L.trayH * 0.52, trayCenterZ + L.trayD * 0.5 - 0.001 * L.S);
        animGroup.add(bezelMesh);
        bezelGeo.dispose();

        const lensGeo = new THREE.SphereGeometry(0.007 * L.S, 10, 8);
        const lensMesh = markNamedPart(makeMesh('tray_ration_indicator', lensGeo, matRationBeacon, false));
        lensMesh.position.set(0.062 * L.S, L.trayH * 0.52, trayCenterZ + L.trayD * 0.5 + 0.007 * L.S);
        animGroup.add(lensMesh);
        lensGeo.dispose();
    }

    const closedBodyProfile = [
        [0, 0.004 * L.S], [L.rCan * 0.86, 0.004 * L.S], [L.rCan * 0.92, 0], [L.rRim, 0],
        [L.rRim, 0.009 * L.S], [L.rCan, 0.012 * L.S],
        [L.rCan, 0.026 * L.S], [L.rCan + 0.0024 * L.S, 0.032 * L.S], [L.rCan, 0.038 * L.S],
        [L.rCan, 0.060 * L.S], [L.rCan + 0.0024 * L.S, 0.066 * L.S], [L.rCan, 0.072 * L.S],
        [L.rCan, 0.094 * L.S], [L.rCan + 0.0024 * L.S, 0.100 * L.S], [L.rCan, 0.106 * L.S],
        [L.rCan, L.canH - 0.011 * L.S], [L.rRim, L.canH - 0.008 * L.S], [L.rRim, L.canH],
        [L.rCan * 0.92, L.canH], [L.rCan * 0.88, L.canH - 0.006 * L.S],
        [L.rCan * 0.62, L.canH - 0.005 * L.S], [L.rCan * 0.58, L.canH - 0.007 * L.S],
        [L.rCan * 0.34, L.canH - 0.005 * L.S], [0, L.canH - 0.006 * L.S]
    ];
    const openBodyProfile = [
        [0, 0.004 * L.S], [L.rCan * 0.86, 0.004 * L.S], [L.rCan * 0.92, 0], [L.rRim, 0],
        [L.rRim, 0.009 * L.S], [L.rCan, 0.012 * L.S],
        [L.rCan, 0.026 * L.S], [L.rCan + 0.0024 * L.S, 0.032 * L.S], [L.rCan, 0.038 * L.S],
        [L.rCan, 0.060 * L.S], [L.rCan + 0.0024 * L.S, 0.066 * L.S], [L.rCan, 0.072 * L.S],
        [L.rCan, 0.094 * L.S], [L.rCan + 0.0024 * L.S, 0.100 * L.S], [L.rCan, 0.106 * L.S],
        [L.rCan, L.canH - 0.011 * L.S], [L.rRim, L.canH - 0.008 * L.S], [L.rRim, L.canH],
        [L.rCan * 0.91, L.canH], [L.rCan * 0.89, L.canH - 0.030 * L.S], [0, L.canH - 0.030 * L.S]
    ];
    const labelProfile = [
        [L.rCan + 0.001 * L.S, 0.016 * L.S], [L.rLabel, 0.017 * L.S],
        [L.rLabel, L.canH - 0.017 * L.S], [L.rCan + 0.001 * L.S, L.canH - 0.016 * L.S]
    ];
    const bandTopProfile = [
        [L.rLabel, L.canH - 0.026 * L.S], [L.rLabel + 0.0018 * L.S, L.canH - 0.025 * L.S],
        [L.rLabel + 0.0018 * L.S, L.canH - 0.017 * L.S], [L.rLabel, L.canH - 0.016 * L.S]
    ];
    const bandBotProfile = [
        [L.rLabel, 0.016 * L.S], [L.rLabel + 0.0018 * L.S, 0.017 * L.S],
        [L.rLabel + 0.0018 * L.S, 0.025 * L.S], [L.rLabel, 0.026 * L.S]
    ];

    const closedBodyGeo = bakeConvexEdgeHighlight(makeLatheProfile(closedBodyProfile, 18));
    const openBodyGeo = bakeConvexEdgeHighlight(makeLatheProfile(openBodyProfile, 18));
    const labelGeo = makeLatheProfile(labelProfile, 18);
    const bandTopGeo = makeLatheProfile(bandTopProfile, 18);
    const bandBotGeo = makeLatheProfile(bandBotProfile, 18);
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

    const buildPullTabPts = () => [
        [0, 0, -0.004 * L.S], [0.012 * L.S, 0.002 * L.S, 0.008 * L.S],
        [0.013 * L.S, 0.004 * L.S, 0.026 * L.S], [0, 0.005 * L.S, 0.034 * L.S],
        [-0.013 * L.S, 0.004 * L.S, 0.026 * L.S], [-0.012 * L.S, 0.002 * L.S, 0.008 * L.S],
        [0, 0, -0.004 * L.S]
    ];
    const pullTabGeo = makeTaperedTube(buildPullTabPts(), 0.0034 * L.S, 12, 6, { closed: true });

    for (const [idx, spec] of canSpecs.entries()) {
        const i = idx + 1;
        const isOpen = Boolean(spec.hero && L.hasOpenTopCan);
        const canGroup = makeGroup(`tin_can_unit_${i}`);
        canGroup.position.set(spec.x, spec.y, spec.z);
        canGroup.rotation.y = spec.yaw;
        animGroup.add(canGroup);

        const bodyMesh = markNamedPart(makeMesh(`can_body_${i}`, isOpen ? openBodyGeo : closedBodyGeo, matTin));
        canGroup.add(bodyMesh);

        const labelMesh = makeMesh(`can_label_${i}`, labelGeo, matLabelMain);
        canGroup.add(labelMesh);
        canGroup.add(makeMesh(`can_band_top_${i}`, bandTopGeo, matLabelBand));
        canGroup.add(makeMesh(`can_band_bot_${i}`, bandBotGeo, matLabelTrim));

        mountSurfaceDecal(`can_decal_front_${i}`, labelMesh, matFrontDecal, [0.088 * L.S, 0.084 * L.S], {
            face: '+z', shape: 'rect', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: canGroup
        });
        if (spec.back || spec.hero) {
            mountSurfaceDecal(`can_decal_back_${i}`, labelMesh, matBackDecal, [0.072 * L.S, 0.072 * L.S], {
                face: '-z', shape: 'rect', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: canGroup
            });
        }

        if (!isOpen) {
            const tabMesh = makeMesh(`can_pull_tab_${i}`, pullTabGeo, matTinDark);
            tabMesh.position.set(0, L.canH - 0.004 * L.S, 0.002 * L.S);
            canGroup.add(tabMesh);

            const revMesh = makeMesh(`can_tab_rivet_${i}`, rivetGeo, matBrass);
            revMesh.position.set(0, L.canH - 0.003 * L.S, 0.002 * L.S);
            canGroup.add(revMesh);

            if (spec.hero && !L.hasWoodenTray) {
                const sealMesh = markNamedPart(makeMesh('hero_freshness_seal', rivetGeo, matRationBeacon, false));
                sealMesh.scale.set(1.2, 0.65, 1.2);
                sealMesh.position.set(0, L.canH - 0.001 * L.S, -0.022 * L.S);
                canGroup.add(sealMesh);
            }
        } else {
            const sauceY = L.canH - 0.015 * L.S;
            const sauceGeo = makeLatheProfile([
                [0, sauceY - 0.018 * L.S], [L.rCan * 0.87, sauceY - 0.018 * L.S],
                [L.rCan * 0.87, sauceY], [L.rCan * 0.52, sauceY + 0.002 * L.S], [0, sauceY + 0.001 * L.S]
            ], 16);
            canGroup.add(markNamedPart(makeMesh('open_can_sauce_fill', sauceGeo, matSauce)));
            sauceGeo.dispose();

            const chunkOffsets = [
                [-0.020, 0.004, 0.014, 0.017],
                [0.018, 0.005, 0.018, 0.015],
                [-0.014, 0.003, -0.018, 0.016],
                [0.020, 0.004, -0.012, 0.014],
                [0.000, 0.006, 0.002, 0.018]
            ];
            for (const [ci, [cx, cy, cz, cr]] of chunkOffsets.entries()) {
                const cGeo = makeSmoothBlob(cr * L.S, { wSeg: 10, hSeg: 8, amp: 0.16, freq: 2.2, scaleY: 0.72, seed: 30 + ci * 7 });
                const chunk = makeMesh(`open_can_chunk_${ci + 1}`, cGeo, matChunk);
                chunk.position.set(cx * L.S, sauceY + cy * L.S, cz * L.S);
                chunk.rotation.set((rand() - 0.5) * 0.25, rand() * Math.PI, (rand() - 0.5) * 0.25);
                canGroup.add(chunk);
                cGeo.dispose();
            }

            const leafGeo = makeCurvedPatch(0.026 * L.S, 0.018 * L.S, 0.003 * L.S, 0.35, 0.25, { segX: 4, segY: 4, oval: 0.85 });
            const leafMesh = makeMesh('open_can_garnish_leaf', leafGeo, matGarnish);
            leafMesh.position.set(-0.006 * L.S, sauceY + 0.013 * L.S, 0.008 * L.S);
            leafMesh.rotation.set(-Math.PI * 0.42, 0.4, 0.22);
            canGroup.add(leafMesh);
            leafGeo.dispose();

            const spoonPts = [
                [0.004 * L.S, sauceY - 0.004 * L.S, 0.006 * L.S],
                [0.028 * L.S, L.canH + 0.008 * L.S, 0.018 * L.S],
                [0.068 * L.S, L.canH + 0.042 * L.S, 0.032 * L.S]
            ];
            const spoonHandleGeo = makeTaperedTube(spoonPts, [0.004 * L.S, 0.0045 * L.S, 0.0065 * L.S], 10, 6, { profile: 'strap', aspect: 0.45 });
            canGroup.add(markNamedPart(makeMesh('serving_spoon_handle', spoonHandleGeo, matTin)));
            spoonHandleGeo.dispose();

            const lidPivot = mountPivotAtLocal('lid_pivot', canGroup, [0, L.canH - 0.002 * L.S, -L.rCan * 0.88], {
                role: 'hinge_lid', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-115, 0] }
            });
            const lidOffset = makeOffsetGroup(lidPivot, 'lid_offset', { rot: [-Math.PI * 0.44, 0, 0], pos: [0, 0, 0] });

            const peeledLidGeo = bakeConvexEdgeHighlight(makeLatheProfile([
                [0, 0], [L.rCan * 0.86, 0], [L.rCan * 0.86, 0.004 * L.S],
                [L.rCan * 0.56, 0.005 * L.S], [L.rCan * 0.34, 0.003 * L.S], [0, 0.004 * L.S]
            ], 16));
            const peeledLid = markNamedPart(makeMesh('open_can_peeled_lid', peeledLidGeo, matTin));
            peeledLid.position.set(0, 0, L.rCan * 0.86);
            lidOffset.add(peeledLid);
            peeledLidGeo.dispose();

            const peeledTab = makeMesh('open_can_peeled_tab', pullTabGeo, matTinDark);
            peeledTab.position.set(0, 0.005 * L.S, L.rCan * 1.15);
            lidOffset.add(peeledTab);

            const peeledRivet = makeMesh('open_can_peeled_rivet', rivetGeo, matBrass);
            peeledRivet.position.set(0, 0.005 * L.S, L.rCan * 1.15);
            lidOffset.add(peeledRivet);

            if (!L.hasWoodenTray) {
                const lidBeacon = markNamedPart(makeMesh('hero_freshness_seal', rivetGeo, matRationBeacon, false));
                lidBeacon.scale.set(1.15, 0.7, 1.15);
                lidBeacon.position.set(0, 0.006 * L.S, L.rCan * 0.86);
                lidOffset.add(lidBeacon);
            }
        }
    }

    closedBodyGeo.dispose();
    openBodyGeo.dispose();
    labelGeo.dispose();
    bandTopGeo.dispose();
    bandBotGeo.dispose();
    rivetGeo.dispose();
    pullTabGeo.dispose();

    addSocket('pickup_center', animGroup, [0, L.centerY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_canned_stack_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}