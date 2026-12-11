// Asset: plaid_tartan_bagpipes | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Great Highland Plaid Tartan Bagpipes with 3 turned drones, blowpipe, chanter, silk cords, skinned tassel, and optional walnut display cradle.

export const meta = {
    id: 'plaid_tartan_bagpipes',
    name: 'Plaid Tartan Bagpipes',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'musical_instrument', 'cultural_artifact'],
    sceneTags: ['bagpipes', 'tartan', 'plaid', 'scottish', 'instrument', 'music', 'showcase', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_stewart', options: ['royal_stewart', 'black_watch', 'highland_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        droneLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 },
        hasDisplayStand: { type: 'boolean', group: 'structure', default: true },
        hasTasselCords: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Stewart Hero', values: { colorway: 'royal_stewart', accentColor: '', droneLength: 1.0, hasDisplayStand: true, hasTasselCords: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Black Watch', values: { colorway: 'black_watch', accentColor: '', droneLength: 0.85, hasDisplayStand: false, hasTasselCords: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Highland Gold', values: { colorway: 'highland_gold', accentColor: '', droneLength: 1.15, hasDisplayStand: true, hasTasselCords: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Evening Ceilidh Glow', values: { colorway: 'royal_stewart', accentColor: '#FF9E2C', droneLength: 1.05, hasDisplayStand: true, hasTasselCords: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Handheld Black Watch', values: { colorway: 'black_watch', accentColor: '#3FB950', droneLength: 1.10, hasDisplayStand: false, hasTasselCords: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['scottish_snare_drum', 'highland_fiddle_case', 'celtic_harp_showcase', 'brass_bugle_display'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeLoftSurface,
        makeTaperedTube, makeFaceted, makeSkinnedTube, makeCanvasDecal,
        mountSurfaceDecal, bakeConvexEdgeHighlight, registerJoint,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_stewart', 'black_watch', 'highland_gold'], 'royal_stewart');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const droneLength = clamp(options.droneLength, 0.85, 1.15, 1.0);
    const hasDisplayStand = options.hasDisplayStand !== undefined ? Boolean(options.hasDisplayStand) : true;
    const hasTasselCords = options.hasTasselCords !== undefined ? Boolean(options.hasTasselCords) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, droneLength, hasDisplayStand, hasTasselCords, nightMode, scale: S });

    const PALETTES = {
        royal_stewart: {
            tartanBase: '#A61E2B', tartanBandA: '#1A3B2E', tartanBandB: '#182A4E',
            tartanStripeA: '#F2C94C', tartanStripeB: '#FFF6E5',
            wood: '#2A221E', plinth: '#6B4423', brass: '#D4A24C', ivory: '#F2E7D0',
            cord: '#B92935', leather: '#4B2F1D', glow: '#FF9E2C'
        },
        black_watch: {
            tartanBase: '#1C4B3A', tartanBandA: '#14243E', tartanBandB: '#151920',
            tartanStripeA: '#2D6B53', tartanStripeB: '#4A6FA5',
            wood: '#23201E', plinth: '#4A3321', brass: '#C8B074', ivory: '#EAE2CE',
            cord: '#1E5B43', leather: '#2E2620', glow: '#3FB950'
        },
        highland_gold: {
            tartanBase: '#B8832B', tartanBandA: '#5A1F24', tartanBandB: '#1E3F31',
            tartanStripeA: '#FFF3D1', tartanStripeB: '#D9534F',
            wood: '#332218', plinth: '#5C3920', brass: '#DEB052', ivory: '#F5EBD6',
            cord: '#8C252E', leather: '#422818', glow: '#FFB84D'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_stewart;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        plinthW: 0.68 * S,
        plinthH: 0.085 * S,
        plinthD: 0.44 * S,
        bagY: hasDisplayStand ? 0.34 * S : 0.24 * S,
        bagHalfW: 0.23 * S,
        rBagY: 0.145 * S,
        rBagZ: 0.112 * S,
        bassLen: 0.68 * droneLength * S,
        tenorOuterLen: 0.48 * droneLength * S,
        tenorInnerLen: 0.45 * droneLength * S,
        blowLen: 0.27 * S,
        chanterLen: 0.38 * S,
        rDroneBase: 0.015 * S,
        rChanterBase: 0.014 * S,
        rCord: 0.0075 * S
    });

    const matTartan = makeCanvasDecal('mat_bagpipe_tartan', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.tartanBase;
        ctx2d.fillRect(0, 0, w, h);

        const drawSett = (horizontal) => {
            const drawBand = (pos, thick, color, alpha) => {
                ctx2d.save();
                ctx2d.globalAlpha = alpha;
                ctx2d.fillStyle = color;
                if (horizontal) ctx2d.fillRect(0, pos, w, thick);
                else ctx2d.fillRect(pos, 0, thick, h);
                ctx2d.restore();
            };
            const step = 128;
            for (let base = 0; base < w; base += step) {
                drawBand(base + 14, 28, pal.tartanBandA, 0.72);
                drawBand(base + 54, 20, pal.tartanBandB, 0.74);
                drawBand(base + 25, 5, pal.tartanStripeA, 0.88);
                drawBand(base + 62, 4, pal.tartanStripeB, 0.86);
                drawBand(base + 96, 12, pal.tartanBandA, 0.62);
                drawBand(base + 101, 3, pal.tartanStripeA, 0.82);
            }
        };
        drawSett(false);
        drawSett(true);

        ctx2d.save();
        ctx2d.strokeStyle = 'rgba(20, 14, 12, 0.14)';
        ctx2d.lineWidth = 1.5;
        for (let i = -h; i < w + h; i += 6) {
            ctx2d.beginPath();
            ctx2d.moveTo(i, 0);
            ctx2d.lineTo(i - h, h);
            ctx2d.stroke();
        }
        ctx2d.restore();
    }, { width: 512, height: 512, transparent: false, roughness: 0.84, metalness: 0.02 });

    const matWood = makeMat('mat_bagpipe_wood', 'wood_natural', { color: pal.wood, roughness: 0.40, metalness: 0.04, hdrClearcoat: 0.35 });
    const matPlinth = makeMat('mat_bagpipe_plinth', 'wood_natural', { color: pal.plinth, roughness: 0.74, metalness: 0.02 });
    const matBrass = makeMat('mat_bagpipe_brass', 'metal_hardware', { color: pal.brass, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92 });
    const matIvory = makeMat('mat_bagpipe_ivory', 'secondary_trim', { color: pal.ivory, roughness: 0.34, metalness: 0.04, microKind: 'horn_bone' });
    const matCord = makeMat('mat_bagpipe_cord', 'cloth_accent', { color: pal.cord, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_bagpipe_leather', 'secondary_trim', { color: pal.leather, roughness: 0.76, metalness: 0.02, microKind: 'leather' });
    const matBore = makeMat('mat_bagpipe_bore', 'secondary_trim', { color: '#141212', roughness: 0.90, metalness: 0.02 });
    const matGem = makeMat('mat_bagpipe_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_stewart;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bagpipe_wood) matByName.mat_bagpipe_wood.color.set(p.wood);
        if (matByName.mat_bagpipe_plinth) matByName.mat_bagpipe_plinth.color.set(p.plinth);
        if (matByName.mat_bagpipe_brass) matByName.mat_bagpipe_brass.color.set(p.brass);
        if (matByName.mat_bagpipe_ivory) matByName.mat_bagpipe_ivory.color.set(p.ivory);
        if (matByName.mat_bagpipe_cord) matByName.mat_bagpipe_cord.color.set(p.cord);
        if (matByName.mat_bagpipe_leather) matByName.mat_bagpipe_leather.color.set(p.leather);
        if (matByName.mat_bagpipe_gem) {
            matByName.mat_bagpipe_gem.color.set(g);
            setDayEmissive(matByName.mat_bagpipe_gem, g, 0.25);
            setNightEmissive(matByName.mat_bagpipe_gem, g, 1.45);
        }
    });

    // 1. Hero Plaid Tartan Bag (Teardrop Loft + Piping Seam + Fringe)
    const bagPath = [
        [-L.bagHalfW, L.bagY - 0.03 * S, 0],
        [-L.bagHalfW * 0.72, L.bagY - 0.025 * S, 0],
        [-L.bagHalfW * 0.30, L.bagY - 0.01 * S, 0],
        [0.01 * S, L.bagY + 0.01 * S, 0],
        [L.bagHalfW * 0.45, L.bagY + 0.03 * S, 0],
        [L.bagHalfW * 0.82, L.bagY + 0.045 * S, 0],
        [L.bagHalfW * 1.02, L.bagY + 0.052 * S, 0]
    ];
    const bagStations = [
        { t: 0.00, profile: 'circle', scaleX: 0.012 * S, scaleY: 0.010 * S },
        { t: 0.14, profile: 'circle', scaleX: L.rBagY * 0.72, scaleY: L.rBagZ * 0.76 },
        { t: 0.36, profile: 'circle', scaleX: L.rBagY * 1.00, scaleY: L.rBagZ * 1.00 },
        { t: 0.58, profile: 'circle', scaleX: L.rBagY * 0.88, scaleY: L.rBagZ * 0.90 },
        { t: 0.78, profile: 'circle', scaleX: L.rBagY * 0.56, scaleY: L.rBagZ * 0.58 },
        { t: 0.92, profile: 'circle', scaleX: L.rBagY * 0.34, scaleY: L.rBagZ * 0.36 },
        { t: 1.00, profile: 'circle', scaleX: 0.028 * S, scaleY: 0.028 * S }
    ];
    const bagGeo = makeLoftSurface(bagPath, bagStations, {
        tubularSeg: 22, radialSeg: 18, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
    });
    const bagMesh = markNamedPart(makeMesh('bagpipe_tartan_bag', bagGeo, matTartan));
    animGroup.add(bagMesh);

    const pipingPts = [
        [-L.bagHalfW * 0.88, L.bagY - 0.08 * S, 0],
        [-L.bagHalfW * 0.45, L.bagY - L.rBagY * 0.96, 0],
        [0.0 * S, L.bagY - L.rBagY * 0.88, 0],
        [L.bagHalfW * 0.48, L.bagY - L.rBagY * 0.52, 0],
        [L.bagHalfW * 0.92, L.bagY + 0.01 * S, 0]
    ];
    const pipingMesh = makeMesh('bagpipe_bottom_piping', makeTaperedTube(pipingPts, 0.008 * S, 16, 8), matCord);
    animGroup.add(pipingMesh);

    // Tartan decorative fringe scallops along the lower belly
    const fringeCount = 9;
    const fringeGeo = makeLatheProfile([[0, 0], [0.007 * S, 0.005 * S], [0.004 * S, 0.032 * S], [0, 0.036 * S]], 6);
    for (let i = 0; i < fringeCount; i++) {
        const u = i / (fringeCount - 1);
        const fx = (-0.17 + u * 0.28) * S;
        const fy = L.bagY - L.rBagY * (0.96 - 0.32 * Math.pow(u - 0.32, 2)) - 0.028 * S;
        const fMesh = makeMesh(`bagpipe_fringe_${i}`, fringeGeo, i % 2 === 0 ? matCord : matBrass);
        fMesh.position.set(fx, fy, 0);
        animGroup.add(fMesh);
    }
    fringeGeo.dispose();

    // 2. Turned Drone Builder (Stock + Lower Joint + Tuning Slide + Upper Joint + Bell Top + Bore)
    const buildDrone = (name, anchorPos, rotXYZ, totalLen, isBass) => {
        const g = markNamedPart(makeGroup(name));
        g.position.set(anchorPos[0], anchorPos[1], anchorPos[2]);
        g.rotation.set(rotXYZ[0], rotXYZ[1], rotXYZ[2]);

        const rS = isBass ? L.rDroneBase * 1.18 : L.rDroneBase;
        const stockH = 0.11 * S;
        const stockGeo = makeLatheProfile([
            [0, -0.028 * S], [rS * 1.35, -0.028 * S], [rS * 1.48, 0.01 * S],
            [rS * 1.38, stockH * 0.72], [rS * 1.52, stockH * 0.86], [rS * 1.25, stockH], [0, stockH]
        ], 12);
        const stockMesh = makeMesh(`${name}_stock`, stockGeo, matWood);
        const stockFerGeo = makeLatheProfile([
            [0, stockH * 0.74], [rS * 1.56, stockH * 0.76], [rS * 1.56, stockH * 0.94], [0, stockH * 0.96]
        ], 12);
        const stockFer = makeMesh(`${name}_stock_ferrule`, stockFerGeo, matBrass);
        g.add(stockMesh, stockFer);
        stockGeo.dispose();
        stockFerGeo.dispose();

        const shaftStart = stockH - 0.012 * S;
        const bellStart = totalLen - 0.11 * S;
        const shaftGeo = makeLatheProfile([
            [0, shaftStart], [rS * 0.96, shaftStart], [rS * 0.92, shaftStart + (bellStart - shaftStart) * 0.45],
            [rS * 1.02, bellStart], [0, bellStart]
        ], 12);
        const shaftMesh = makeMesh(`${name}_shaft`, shaftGeo, matWood);
        g.add(shaftMesh);
        shaftGeo.dispose();

        // Tuning slides (2 for bass drone, 1 for tenor drones)
        const slideFracs = isBass ? [0.34, 0.64] : [0.46];
        for (let si = 0; si < slideFracs.length; si++) {
            const sy = shaftStart + (bellStart - shaftStart) * slideFracs[si];
            const slideGeo = makeLatheProfile([
                [0, sy - 0.028 * S], [rS * 1.28, sy - 0.026 * S], [rS * 1.34, sy - 0.010 * S],
                [rS * 1.34, sy + 0.010 * S], [rS * 1.28, sy + 0.026 * S], [0, sy + 0.028 * S]
            ], 12);
            const slideMesh = makeMesh(`${name}_slide_${si}`, slideGeo, matBrass);
            const mountGeo = makeLatheProfile([
                [0, sy - 0.008 * S], [rS * 1.62, sy - 0.006 * S], [rS * 1.68, sy],
                [rS * 1.62, sy + 0.006 * S], [0, sy + 0.008 * S]
            ], 12);
            const mountMesh = makeMesh(`${name}_ivory_mount_${si}`, mountGeo, matIvory);
            g.add(slideMesh, mountMesh);
            slideGeo.dispose();
            mountGeo.dispose();
        }

        // Flared bell top + ivory ring cap + dark bore recess
        const bellGeo = makeLatheProfile([
            [0, bellStart - 0.01 * S], [rS * 1.05, bellStart],
            [rS * 1.42, bellStart + 0.045 * S], [rS * 1.88, totalLen - 0.022 * S],
            [rS * 1.72, totalLen], [0, totalLen]
        ], 14);
        const bellMesh = makeMesh(`${name}_bell`, bellGeo, matWood);
        const capGeo = makeLatheProfile([
            [0, totalLen - 0.026 * S], [rS * 1.94, totalLen - 0.022 * S],
            [rS * 2.02, totalLen - 0.006 * S], [rS * 1.82, totalLen + 0.005 * S], [0, totalLen + 0.005 * S]
        ], 14);
        const capMesh = makeMesh(`${name}_ivory_cap`, capGeo, matIvory);
        const boreGeo = makeLatheProfile([
            [0, totalLen + 0.001 * S], [rS * 0.92, totalLen + 0.001 * S],
            [rS * 0.92, totalLen + 0.007 * S], [0, totalLen + 0.007 * S]
        ], 10);
        const boreMesh = makeMesh(`${name}_bore`, boreGeo, matBore, false);
        g.add(bellMesh, capMesh, boreMesh);
        bellGeo.dispose();
        capGeo.dispose();
        boreGeo.dispose();

        animGroup.add(g);
        return g;
    };

    const bassAnchor = [-0.12 * S, L.bagY + L.rBagY * 0.72, -0.028 * S];
    const tenorOuterAnchor = [-0.045 * S, L.bagY + L.rBagY * 0.80, 0.024 * S];
    const tenorInnerAnchor = [0.032 * S, L.bagY + L.rBagY * 0.76, -0.020 * S];

    const bassRot = [-0.07, 0.0, 0.30];
    const tenorOuterRot = [0.06, 0.0, 0.14];
    const tenorInnerRot = [-0.05, 0.0, -0.04];

    buildDrone('drone_bass', bassAnchor, bassRot, L.bassLen, true);
    buildDrone('drone_tenor_outer', tenorOuterAnchor, tenorOuterRot, L.tenorOuterLen, false);
    buildDrone('drone_tenor_inner', tenorInnerAnchor, tenorInnerRot, L.tenorInnerLen, false);

    // Helper to evaluate a world point along a tilted drone axis (+Y local)
    const evalDronePoint = (anchor, rotXYZ, distY) => {
        const v = new THREE.Vector3(0, distY, 0);
        v.applyEuler(new THREE.Euler(rotXYZ[0], rotXYZ[1], rotXYZ[2], 'XYZ'));
        return [anchor[0] + v.x, anchor[1] + v.y, anchor[2] + v.z];
    };

    // 3. Blowpipe (Front-Right Angled Pipe with Brass Ferrule & Ergonomic Mouthpiece)
    const blowGroup = markNamedPart(makeGroup('bagpipe_blowpipe'));
    blowGroup.position.set(0.115 * S, L.bagY + L.rBagY * 0.56, 0.015 * S);
    blowGroup.rotation.set(0.08, 0.0, -0.52);
    const blowGeo = makeLatheProfile([
        [0, -0.025 * S], [0.018 * S, -0.025 * S], [0.020 * S, 0.05 * S],
        [0.013 * S, 0.07 * S], [0.011 * S, L.blowLen * 0.76],
        [0.014 * S, L.blowLen * 0.82], [0.008 * S, L.blowLen], [0, L.blowLen]
    ], 12);
    const blowFerGeo = makeLatheProfile([
        [0, 0.045 * S], [0.022 * S, 0.048 * S], [0.022 * S, 0.068 * S], [0, 0.070 * S]
    ], 12);
    const blowTipGeo = makeLatheProfile([
        [0, L.blowLen * 0.78], [0.015 * S, L.blowLen * 0.82], [0.009 * S, L.blowLen + 0.012 * S], [0, L.blowLen + 0.014 * S]
    ], 10);
    blowGroup.add(
        makeMesh('blowpipe_body', blowGeo, matWood),
        makeMesh('blowpipe_ferrule', blowFerGeo, matBrass),
        makeMesh('blowpipe_mouthpiece', blowTipGeo, matIvory)
    );
    blowGeo.dispose(); blowFerGeo.dispose(); blowTipGeo.dispose();
    animGroup.add(blowGroup);

    // 4. Melody Chanter (Front-Right Downward Conical Pipe with Finger Holes & Ivory Sole)
    const chanterGroup = markNamedPart(makeGroup('bagpipe_chanter'));
    chanterGroup.position.set(L.bagHalfW * 0.94, L.bagY + 0.048 * S, 0.008 * S);
    chanterGroup.rotation.set(0.06, 0.0, -2.52);
    const chanterGeo = makeLatheProfile([
        [0, -0.025 * S], [0.024 * S, -0.025 * S], [0.026 * S, 0.045 * S],
        [L.rChanterBase, 0.065 * S], [L.rChanterBase * 1.32, L.chanterLen - 0.045 * S],
        [L.rChanterBase * 2.05, L.chanterLen - 0.015 * S], [L.rChanterBase * 1.90, L.chanterLen], [0, L.chanterLen]
    ], 14);
    const chanterFerGeo = makeLatheProfile([
        [0, 0.036 * S], [0.028 * S, 0.040 * S], [0.028 * S, 0.060 * S], [0, 0.064 * S]
    ], 12);
    const chanterSoleGeo = makeLatheProfile([
        [0, L.chanterLen - 0.022 * S], [L.rChanterBase * 2.15, L.chanterLen - 0.018 * S],
        [L.rChanterBase * 2.22, L.chanterLen - 0.004 * S], [L.rChanterBase * 2.00, L.chanterLen + 0.006 * S], [0, L.chanterLen + 0.006 * S]
    ], 14);
    chanterGroup.add(
        makeMesh('chanter_body', chanterGeo, matWood),
        makeMesh('chanter_ferrule', chanterFerGeo, matBrass),
        makeMesh('chanter_sole', chanterSoleGeo, matIvory)
    );
    chanterGeo.dispose(); chanterFerGeo.dispose(); chanterSoleGeo.dispose();

    const holeGeo = new THREE.CylinderGeometry(0.0038 * S, 0.0038 * S, 0.006 * S, 8);
    for (let hi = 0; hi < 7; hi++) {
        const hy = (0.105 + hi * 0.032) * S;
        const rAtH = L.rChanterBase * (1.02 + hi * 0.045);
        const hole = makeMesh(`chanter_hole_${hi}`, holeGeo, matBore, false);
        hole.rotation.x = Math.PI * 0.5;
        hole.position.set(0, hy, rAtH);
        chanterGroup.add(hole);
    }
    holeGeo.dispose();
    animGroup.add(chanterGroup);

    // 5. Braided Silk Drone Cords & Skinned Hanging Tassel (hasTasselCords)
    if (hasTasselCords) {
        const pBass = evalDronePoint(bassAnchor, bassRot, L.bassLen * 0.62);
        const pTenorOut = evalDronePoint(tenorOuterAnchor, tenorOuterRot, L.tenorOuterLen * 0.66);
        const pTenorIn = evalDronePoint(tenorInnerAnchor, tenorInnerRot, L.tenorInnerLen * 0.68);

        const cord1Pts = [
            pBass,
            [(pBass[0] + pTenorOut[0]) * 0.5, (pBass[1] + pTenorOut[1]) * 0.5 - 0.055 * S, (pBass[2] + pTenorOut[2]) * 0.5 + 0.025 * S],
            pTenorOut
        ];
        const cord2Pts = [
            pTenorOut,
            [(pTenorOut[0] + pTenorIn[0]) * 0.5, (pTenorOut[1] + pTenorIn[1]) * 0.5 - 0.048 * S, (pTenorOut[2] + pTenorIn[2]) * 0.5 + 0.022 * S],
            pTenorIn
        ];
        const cord3Pts = [
            pTenorIn,
            [pTenorIn[0] + 0.035 * S, (pTenorIn[1] + L.bagY + L.rBagY * 0.72) * 0.5, pTenorIn[2] + 0.038 * S],
            [0.065 * S, L.bagY + L.rBagY * 0.70, 0.025 * S]
        ];
        animGroup.add(
            markNamedPart(makeMesh('drone_cord_bass_tenor', makeTaperedTube(cord1Pts, L.rCord, 14, 8), matCord)),
            makeMesh('drone_cord_tenor_pair', makeTaperedTube(cord2Pts, L.rCord, 12, 8), matCord),
            makeMesh('drone_cord_bag_tie', makeTaperedTube(cord3Pts, L.rCord * 0.92, 12, 8), matCord)
        );

        const knotGeo = new THREE.SphereGeometry(0.015 * S, 8, 6);
        for (const [ki, kp] of [pBass, pTenorOut, pTenorIn].entries()) {
            const knot = makeMesh(`drone_cord_knot_${ki}`, knotGeo, matCord);
            knot.position.set(kp[0], kp[1], kp[2]);
            animGroup.add(knot);
        }
        knotGeo.dispose();

        // Skinned hanging silk tassel on tassel_pivot -> tassel_1..3_bone
        const tasselAnchor = [
            (pBass[0] + pTenorOut[0]) * 0.5,
            (pBass[1] + pTenorOut[1]) * 0.5 - 0.052 * S,
            (pBass[2] + pTenorOut[2]) * 0.5 + 0.026 * S
        ];
        const tasselPivot = markNamedPart(mountPivotAtLocal('tassel_pivot', animGroup, tasselAnchor, {
            role: 'cloth_chain', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-28, 28], z: [-28, 28] }
        }));
        const tasselPts = [
            [0, 0, 0],
            [0, -0.055 * S, 0.008 * S],
            [0, -0.115 * S, 0.014 * S],
            [0, -0.175 * S, 0.010 * S]
        ];
        const tasselRig = makeSkinnedTube('bagpipe_tassel_cord', tasselPts, [L.rCord * 1.15, L.rCord * 0.9, L.rCord * 0.85, L.rCord * 0.95], matCord, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, tubularSeg: 12, radialSeg: 8
        });
        for (const bone of tasselRig.bones) {
            registerJoint(bone, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-25, 25], z: [-25, 25] } });
        }

        const bellTasselGeo = makeLatheProfile([
            [0, 0.008 * S], [0.012 * S, 0.004 * S], [0.010 * S, -0.012 * S],
            [0.022 * S, -0.058 * S], [0.018 * S, -0.066 * S], [0, -0.066 * S]
        ], 10);
        const bellTassel = makeMesh('bagpipe_tassel_fringe', bellTasselGeo, matCord);
        bellTassel.position.set(tasselRig.tipLocalPos[0], tasselRig.tipLocalPos[1], tasselRig.tipLocalPos[2]);
        const tasselBead = makeMesh('bagpipe_tassel_bead', new THREE.SphereGeometry(0.013 * S, 8, 6), matBrass);
        tasselBead.position.set(tasselRig.tipLocalPos[0], tasselRig.tipLocalPos[1] + 0.004 * S, tasselRig.tipLocalPos[2]);
        tasselRig.tipBone.add(bellTassel, tasselBead);
        bellTasselGeo.dispose();
    }

    // 6. Optional Artisan Walnut Display Cradle & Brass Plaque (hasDisplayStand)
    let corePos = [0.0 * S, L.bagY + 0.01 * S, L.rBagZ + 0.008 * S];
    if (hasDisplayStand) {
        const plinth = markNamedPart(makeMesh('bagpipe_display_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.022 * S, 3, roleProfile.smoothness), matPlinth));
        plinth.position.set(0, 0.022 * S + L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const trimDeck = makeMesh('bagpipe_plinth_inlay', makeRoundedBox(L.plinthW - 0.048 * S, 0.012 * S, L.plinthD - 0.048 * S, 0.006 * S, 2, 2.5), matBrass);
        trimDeck.position.set(0, 0.022 * S + L.plinthH + 0.004 * S, 0);
        animGroup.add(trimDeck);

        const footGeo = makeLatheProfile([[0, 0], [0.022 * S, 0.004 * S], [0.028 * S, 0.016 * S], [0.020 * S, 0.028 * S], [0, 0.028 * S]], 10);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
                foot.position.set(sx * (L.plinthW * 0.40), 0, sz * (L.plinthD * 0.36));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        // Twin turned cradle pillars & U-shaped padded leather saddle supporting the tartan bag
        const postGeo = makeLatheProfile([
            [0, 0], [0.032 * S, 0.008 * S], [0.018 * S, 0.04 * S],
            [0.022 * S, 0.08 * S], [0.016 * S, 0.125 * S], [0.024 * S, 0.145 * S], [0, 0.145 * S]
        ], 12);
        const postBaseY = 0.022 * S + L.plinthH - 0.008 * S;
        for (const [pi, px] of [-0.115 * S, 0.095 * S].entries()) {
            const post = markNamedPart(makeMesh(`stand_cradle_post_${pi}`, postGeo, matPlinth));
            post.position.set(px, postBaseY, 0);
            const cradleArc = [
                [px, L.bagY - L.rBagY * 0.35, -L.rBagZ * 0.88],
                [px, L.bagY - L.rBagY * 0.94, -L.rBagZ * 0.45],
                [px, L.bagY - L.rBagY * 1.04, 0],
                [px, L.bagY - L.rBagY * 0.94, L.rBagZ * 0.45],
                [px, L.bagY - L.rBagY * 0.35, L.rBagZ * 0.88]
            ];
            const cradleMesh = makeMesh(`stand_cradle_u_${pi}`, makeTaperedTube(cradleArc, 0.012 * S, 14, 8), matLeather);
            animGroup.add(post, cradleMesh);
        }
        postGeo.dispose();

        // Rear craftsman recess on -Z of plinth for back_34 detail
        const rearPanel = makeMesh('plinth_rear_recess', makeRecessedPanel(L.plinthW * 0.56, L.plinthH * 0.58, 0.024 * S, 0.012 * S, 0.012 * S, 0.004 * S), matBrass);
        rearPanel.rotation.y = Math.PI;
        rearPanel.position.set(0, 0.022 * S + L.plinthH * 0.5, -L.plinthD * 0.5 + 0.006 * S);
        animGroup.add(rearPanel);

        // Front brass name plaque + 512px decal
        const plaqueHousing = markNamedPart(makeMesh('bagpipe_plaque_bezel', makeRoundedBox(0.32 * S, 0.058 * S, 0.026 * S, 0.008 * S, 2, 2.5), matBrass));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.008 * S, [0, 0, 0], animGroup);
        const matPlaque = makeCanvasDecal('mat_bagpipe_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#191410';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = pal.brass;
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#F7E7C4';
            ctx2d.font = 'bold 38px Georgia, serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('HIGHLAND BAGPIPES', w * 0.5, h * 0.52, w - 56);
        }, {
            width: 512, height: 128, transparent: false, roughness: 0.34, metalness: 0.12,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
            nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
        });
        mountSurfaceDecal('bagpipe_plaque_face', plaqueHousing, matPlaque, [0.28 * S, 0.044 * S], { face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup });

        corePos = [0, 0.022 * S + L.plinthH + 0.016 * S, L.plinthD * 0.5 - 0.05 * S];
    } else {
        // Standalone Cairngorm brass brooch medallion on the front of the tartan bag
        const broochBase = makeMesh('bagpipe_brooch_frame', bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.068 * S, 0.020 * S, 0.014 * S, 2, 2.5)), matBrass);
        broochBase.position.set(corePos[0], corePos[1], corePos[2] - 0.008 * S);
        animGroup.add(broochBase);
    }

    // 7. Highland Cairngorm Jewel (Standard core_pivot)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, corePos, {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.006 * S, bobHz: 0.7 }
    }));
    const gemMesh = makeMesh('bagpipe_cairngorm_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0))), matGem, false);
    corePivot.add(gemMesh);

    const bassTopPos = evalDronePoint(bassAnchor, bassRot, L.bassLen + 0.14 * S);
    addSocket('label_anchor', animGroup, [0, bassTopPos[1], 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_bagpipes_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}