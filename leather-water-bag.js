// Asset: leather_water_bag | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi ranger leather waterskin with stitched welt seams, carved wood spout, cork stopper, brass harness & water-drop crest
// Rig: handheld_showcase (auto-bottom, pickup_center socket, capsule collider)

export const meta = {
    id: 'leather_water_bag',
    name: 'Leather Water Bag',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_hydration'],
    sceneTags: ['water_bag', 'waterskin', 'canteen', 'survival', 'ranger', 'loot', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ranger_tan', options: ['ranger_tan', 'desert_sand', 'alpine_slate', 'royal_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fullness: { type: 'number', group: 'proportion', default: 0.74, min: 0.48, max: 0.92, step: 0.04 },
        hasHarness: { type: 'boolean', group: 'structure', default: true },
        hasCrestTag: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ranger Waterskin', values: { colorway: 'ranger_tan', accentColor: '', fullness: 0.74, hasHarness: true, hasCrestTag: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pocket Canteen', values: { colorway: 'desert_sand', accentColor: '', fullness: 0.52, hasHarness: false, hasCrestTag: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Expedition Full Skin', values: { colorway: 'alpine_slate', accentColor: '', fullness: 0.92, hasHarness: true, hasCrestTag: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Luminous Spring Flask', values: { colorway: 'royal_cobalt', accentColor: '#00E5FF', fullness: 0.78, hasHarness: true, hasCrestTag: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bare Nomad Pouch', values: { colorway: 'desert_sand', accentColor: '#FF9E2C', fullness: 0.64, hasHarness: false, hasCrestTag: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['camp_cooking_pot', 'trail_bedroll_pack', 'wooden_ration_crate', 'brass_field_compass'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ranger_tan', 'desert_sand', 'alpine_slate', 'royal_cobalt'], 'ranger_tan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fullness = clamp(options.fullness, 0.48, 0.92, 0.74);
    const hasHarness = options.hasHarness !== undefined ? Boolean(options.hasHarness) : true;
    const hasCrestTag = options.hasCrestTag !== undefined ? Boolean(options.hasCrestTag) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, fullness, hasHarness, hasCrestTag, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        hostRoleTrack: 'ranger_assassin'
    });

    const PALETTES = {
        ranger_tan: { leather: '#8C532B', trim: '#522E17', wood: '#6E4726', brass: '#D4A24C', cord: '#CBB68E', gem: '#29D3F5' },
        desert_sand: { leather: '#B88954', trim: '#6B4624', wood: '#7D5432', brass: '#D8AC52', cord: '#DDD0B4', gem: '#38C8E8' },
        alpine_slate: { leather: '#4D5C6B', trim: '#2E3742', wood: '#5E422B', brass: '#C2CCD6', cord: '#B7C0C8', gem: '#00E5FF' },
        royal_cobalt: { leather: '#2E5594', trim: '#1E345E', wood: '#644126', brass: '#E2B64D', cord: '#D6C7A3', gem: '#44E2FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.ranger_tan;
    const gemHex = resolveHex(accentColor, pal.gem);

    const depthRatio = 0.56 + (fullness - 0.48) * 0.62;
    const L = strictLayout({
        S,
        rBelly: 0.145 * S,
        bodyH: 0.29 * S,
        neckH: 0.048 * S,
        spoutH: 0.056 * S,
        rNeck: 0.036 * S,
        rSpout: 0.028 * S,
        depthRatio,
        rBellyZ: 0.145 * S * depthRatio,
        rWelt: 0.0085 * S,
        rCord: 0.0055 * S,
        yBelt: 0.135 * S,
        yCrest: 0.165 * S,
        yLug: 0.228 * S,
        rCrest: 0.036 * S
    });

    const matLeather = makeMat('mat_bag_leather', 'primary_surface', {
        color: pal.leather, roughness: 0.72, metalness: 0.03,
        microKind: 'leather', aoMode: 'warm', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_bag_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.64, metalness: 0.04,
        microKind: 'leather', aoMode: 'warm'
    });
    const matWood = makeMat('mat_bag_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood'
    });
    const matCork = makeMat('mat_bag_cork', 'wood_natural', {
        color: '#9C6B3F', roughness: 0.86, metalness: 0.0, microKind: 'cork'
    });
    const matBrass = makeMat('mat_bag_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matCord = makeMat('mat_bag_cord', 'cloth_accent', {
        color: pal.cord, roughness: 0.88, metalness: 0.0, microKind: 'cloth'
    });
    const matGem = makeMat('mat_water_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.12,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.24,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_water_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.fillStyle = '#2B1B10';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#3CCEF2';
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.52);
        ctx.bezierCurveTo(cx + r * 0.42, cy + r * 0.02, cx + r * 0.36, cy + r * 0.48, cx, cy + r * 0.48);
        ctx.bezierCurveTo(cx - r * 0.36, cy + r * 0.48, cx - r * 0.42, cy + r * 0.02, cx, cy - r * 0.52);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#D8F8FF';
        ctx.beginPath();
        ctx.ellipse(cx - r * 0.11, cy + r * 0.08, r * 0.07, r * 0.16, -0.32, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#E8C574';
        ctx.lineWidth = w * 0.024;
        ctx.beginPath();
        ctx.arc(cx, cy + r * 0.52, r * 0.42, Math.PI * 1.18, Math.PI * 1.82);
        ctx.stroke();
    }, { size: 256, clipCircle: true, roughness: 0.44, metalness: 0.14 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ranger_tan;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_bag_leather) matByName.mat_bag_leather.color.set(p.leather);
        if (matByName.mat_bag_trim) matByName.mat_bag_trim.color.set(p.trim);
        if (matByName.mat_bag_wood) matByName.mat_bag_wood.color.set(p.wood);
        if (matByName.mat_bag_brass) matByName.mat_bag_brass.color.set(p.brass);
        if (matByName.mat_bag_cord) matByName.mat_bag_cord.color.set(p.cord);
        if (matByName.mat_water_gem) {
            matByName.mat_water_gem.color.set(g);
            setDayEmissive(matByName.mat_water_gem, g, 0.24);
            setNightEmissive(matByName.mat_water_gem, g, 1.45);
        }
    });

    const profileSamples = [
        [0.00, 0.00],
        [0.54, 0.00],
        [0.78, 0.06],
        [0.95, 0.20],
        [1.00, 0.38],
        [0.94, 0.56],
        [0.78, 0.74],
        [0.54, 0.88],
        [0.30, 0.96],
        [0.25, 1.00]
    ];

    const evalBagRx = (y) => {
        const u = Math.max(0, Math.min(1, y / L.bodyH));
        for (let i = 1; i < profileSamples.length - 1; i++) {
            const [r0, u0] = profileSamples[i];
            const [r1, u1] = profileSamples[i + 1];
            if (u <= u1) {
                const t = u1 > u0 ? (u - u0) / (u1 - u0) : 0;
                return (r0 + (r1 - r0) * t) * L.rBelly;
            }
        }
        return L.rNeck;
    };
    const evalBagRz = (y) => evalBagRx(y) * L.depthRatio;

    const bagPairs = [[0, 0]];
    for (let i = 1; i < profileSamples.length; i++) {
        bagPairs.push([profileSamples[i][0] * L.rBelly, profileSamples[i][1] * L.bodyH]);
    }
    bagPairs.push([0, L.bodyH]);
    const bagGeo = makeLatheProfile(bagPairs, 22, [1.0, 1.0, L.depthRatio]);
    animGroup.add(markNamedPart(makeMesh('water_bag_body', bagGeo, matLeather)));
    bagGeo.dispose();

    const gussetGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rBelly * 0.60, 0],
        [L.rBelly * 0.72, 0.016 * S],
        [L.rBelly * 0.82, 0.032 * S],
        [L.rBelly * 0.68, 0.036 * S],
        [0, 0.016 * S]
    ], 20, [1.0, 1.0, L.depthRatio]));
    animGroup.add(markNamedPart(makeMesh('water_bag_base_gusset', gussetGeo, matTrim)));
    gussetGeo.dispose();

    for (const [sgn, sideTag] of [[-1, 'l'], [1, 'r']]) {
        const weltPts = [];
        for (let k = 0; k <= 10; k++) {
            const y = 0.014 * S + (k / 10) * (L.bodyH - 0.018 * S);
            weltPts.push([sgn * (evalBagRx(y) + 0.002 * S), y, 0]);
        }
        const weltGeo = makeTaperedTube(weltPts, L.rWelt, 16, 7, { profile: 'round' });
        animGroup.add(markNamedPart(makeMesh(`water_bag_welt_${sideTag}`, weltGeo, matTrim)));
        weltGeo.dispose();
    }

    const neckGatherGeo = makeLatheProfile([
        [0, L.bodyH - 0.012 * S],
        [L.rNeck * 1.18, L.bodyH - 0.008 * S],
        [L.rNeck * 1.04, L.bodyH + L.neckH * 0.48],
        [L.rNeck * 1.16, L.bodyH + L.neckH * 0.92],
        [L.rNeck * 0.88, L.bodyH + L.neckH],
        [0, L.bodyH + L.neckH]
    ], 16);
    animGroup.add(markNamedPart(makeMesh('water_bag_neck_gather', neckGatherGeo, matTrim)));
    neckGatherGeo.dispose();

    for (const [idx, yOff] of [[1, 0.24], [2, 0.56]]) {
        const cordPts = [];
        const rWrap = L.rNeck * 1.12;
        const yWrap = L.bodyH + L.neckH * yOff;
        for (let k = 0; k < 14; k++) {
            const a = (k / 14) * Math.PI * 2;
            cordPts.push([Math.cos(a) * rWrap, yWrap + Math.sin(a * 2) * 0.0015 * S, Math.sin(a) * rWrap]);
        }
        const cordGeo = makeTaperedTube(cordPts, L.rCord, 18, 6, { closed: true });
        animGroup.add(makeMesh(`water_bag_neck_cord_${idx}`, cordGeo, matCord));
        cordGeo.dispose();
    }

    const ferruleY = L.bodyH + L.neckH * 0.84;
    const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rSpout * 0.94, ferruleY],
        [L.rNeck * 1.20, ferruleY + 0.004 * S],
        [L.rNeck * 1.20, ferruleY + 0.020 * S],
        [L.rSpout * 0.94, ferruleY + 0.024 * S]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('water_bag_ferrule', ferruleGeo, matBrass)));
    ferruleGeo.dispose();

    const spoutBaseY = L.bodyH + L.neckH * 0.90;
    const spoutTopY = spoutBaseY + L.spoutH;
    const spoutGeo = makeLatheProfile([
        [0, spoutBaseY],
        [L.rSpout * 0.96, spoutBaseY],
        [L.rSpout * 0.90, spoutBaseY + L.spoutH * 0.52],
        [L.rSpout * 1.26, spoutBaseY + L.spoutH * 0.86],
        [L.rSpout * 1.22, spoutTopY],
        [L.rSpout * 0.76, spoutTopY],
        [L.rSpout * 0.72, spoutBaseY + L.spoutH * 0.40],
        [0, spoutBaseY + L.spoutH * 0.40]
    ], 16);
    animGroup.add(markNamedPart(makeMesh('water_bag_spout', spoutGeo, matWood)));
    spoutGeo.dispose();

    const corkBaseY = spoutBaseY + L.spoutH * 0.48;
    const corkTopY = spoutTopY + 0.036 * S;
    const corkGeo = makeLatheProfile([
        [0, corkBaseY],
        [L.rSpout * 0.72, corkBaseY],
        [L.rSpout * 0.96, corkTopY - 0.005 * S],
        [L.rSpout * 0.82, corkTopY],
        [0, corkTopY]
    ], 14);
    animGroup.add(markNamedPart(makeMesh('water_bag_cork', corkGeo, matCork)));
    corkGeo.dispose();

    const corkCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, corkTopY - 0.002 * S],
        [L.rSpout * 0.64, corkTopY - 0.002 * S],
        [L.rSpout * 0.50, corkTopY + 0.011 * S],
        [0, corkTopY + 0.011 * S]
    ], 12));
    animGroup.add(makeMesh('water_bag_cork_cap', corkCapGeo, matBrass));
    corkCapGeo.dispose();

    const pullPts = [];
    const rPull = 0.015 * S;
    for (let k = 0; k < 12; k++) {
        const a = (k / 12) * Math.PI * 2;
        pullPts.push([Math.cos(a) * rPull, corkTopY + 0.016 * S + Math.sin(a) * rPull, 0]);
    }
    const pullGeo = makeTaperedTube(pullPts, 0.0038 * S, 14, 6, { closed: true });
    animGroup.add(makeMesh('water_bag_pull_ring', pullGeo, matBrass));
    pullGeo.dispose();

    const tetherPts = [
        [rPull * 0.92, corkTopY + 0.012 * S, 0.004 * S],
        [L.rSpout * 1.48, spoutTopY - 0.004 * S, 0.014 * S],
        [L.rNeck * 1.42, L.bodyH + L.neckH * 0.62, 0.016 * S],
        [L.rNeck * 1.08, L.bodyH + L.neckH * 0.36, 0.010 * S]
    ];
    const tetherGeo = makeTaperedTube(tetherPts, 0.0038 * S, 14, 6);
    animGroup.add(makeMesh('water_bag_tether_cord', tetherGeo, matCord));
    tetherGeo.dispose();

    const collarBezelY = ferruleY + 0.012 * S;
    const collarBezelZ = L.rNeck * 1.18;
    const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.004 * S], [0.014 * S, -0.004 * S], [0.015 * S, 0.005 * S], [0.011 * S, 0.008 * S], [0, 0.004 * S]
    ], 12));
    const bezelMesh = makeMesh('water_bag_purity_bezel', bezelGeo, matBrass);
    bezelMesh.rotation.x = Math.PI * 0.5;
    bezelMesh.position.set(0, collarBezelY, collarBezelZ);
    animGroup.add(markNamedPart(bezelMesh));
    bezelGeo.dispose();

    const gemGeo = new THREE.SphereGeometry(0.010 * S, 12, 8);
    const gemMesh = makeMesh('water_bag_purity_gem', gemGeo, matGem, false);
    gemMesh.scale.set(1.0, 1.0, 0.65);
    gemMesh.position.set(0, collarBezelY, collarBezelZ + 0.005 * S);
    animGroup.add(markNamedPart(gemMesh));
    gemGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
    const rivetCoords = [
        [-1, 0.055 * S], [1, 0.055 * S],
        [-1, 0.145 * S], [1, 0.145 * S],
        [-1, 0.228 * S], [1, 0.228 * S]
    ];
    rivetCoords.forEach(([sgn, ry], idx) => {
        const riv = makeMesh(`water_bag_seam_rivet_${idx + 1}`, rivetGeo, matBrass);
        riv.position.set(sgn * (evalBagRx(ry) + 0.007 * S), ry, 0);
        animGroup.add(riv);
    });
    rivetGeo.dispose();

    if (hasHarness) {
        const beltPts = [];
        const beltRx = evalBagRx(L.yBelt) + 0.006 * S;
        const beltRz = evalBagRz(L.yBelt) + 0.006 * S;
        for (let k = 0; k < 24; k++) {
            const a = (k / 24) * Math.PI * 2;
            beltPts.push([Math.cos(a) * beltRx, L.yBelt, Math.sin(a) * beltRz]);
        }
        const beltGeo = makeTaperedTube(beltPts, 0.012 * S, 24, 6, { closed: true, profile: 'strap', aspect: 0.42, normalHint: [0, 1, 0] });
        animGroup.add(markNamedPart(makeMesh('water_bag_waist_belt', beltGeo, matTrim)));
        beltGeo.dispose();

        for (const [sgn, sTag] of [[-1, 'l'], [1, 'r']]) {
            const vStrapPts = [];
            const ang = sgn * 0.56;
            for (let k = 0; k <= 8; k++) {
                const y = 0.022 * S + (k / 8) * (L.bodyH - 0.030 * S);
                const rx = evalBagRx(y) + 0.005 * S;
                const rz = evalBagRz(y) + 0.005 * S;
                vStrapPts.push([Math.sin(ang) * rx, y, Math.cos(ang) * rz]);
            }
            const fStrapGeo = makeTaperedTube(vStrapPts, 0.009 * S, 14, 6, { profile: 'strap', aspect: 0.42 });
            animGroup.add(makeMesh(`water_bag_front_strap_${sTag}`, fStrapGeo, matTrim));
            fStrapGeo.dispose();

            const bStrapPts = vStrapPts.map(([px, py, pz]) => [px, py, -pz]);
            const bStrapGeo = makeTaperedTube(bStrapPts, 0.009 * S, 14, 6, { profile: 'strap', aspect: 0.42 });
            animGroup.add(makeMesh(`water_bag_back_strap_${sTag}`, bStrapGeo, matTrim));
            bStrapGeo.dispose();

            const lugX = sgn * (evalBagRx(L.yLug) + 0.010 * S);
            const lugTabGeo = makeRoundedBox(0.022 * S, 0.026 * S, 0.014 * S, 0.004 * S, 1, 2.3);
            const lugTab = makeMesh(`water_bag_lug_tab_${sTag}`, lugTabGeo, matTrim);
            lugTab.position.set(lugX, L.yLug, 0);
            animGroup.add(lugTab);
            lugTabGeo.dispose();

            const ringPts = [];
            const rRing = 0.016 * S;
            for (let k = 0; k < 12; k++) {
                const a = (k / 12) * Math.PI * 2;
                ringPts.push([lugX + sgn * 0.014 * S + Math.cos(a) * rRing * 0.65, L.yLug + Math.sin(a) * rRing, Math.cos(a) * rRing * 0.45]);
            }
            const ringGeo = makeTaperedTube(ringPts, 0.0042 * S, 14, 6, { closed: true });
            animGroup.add(makeMesh(`water_bag_d_ring_${sTag}`, ringGeo, matBrass));
            ringGeo.dispose();
        }

        const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.030 * S, 0.012 * S, 0.004 * S, 1, 2.4));
        const buckle = makeMesh('water_bag_front_buckle', buckleGeo, matBrass);
        buckle.position.set(0, L.yBelt, evalBagRz(L.yBelt) + 0.009 * S);
        animGroup.add(markNamedPart(buckle));
        buckleGeo.dispose();

        const keeperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.036 * S, 0.010 * S, 0.004 * S, 1, 2.4));
        const keeper = makeMesh('water_bag_back_keeper', keeperGeo, matBrass);
        keeper.position.set(0, L.yBelt, -(evalBagRz(L.yBelt) + 0.008 * S));
        animGroup.add(makeMesh('water_bag_back_keeper_pin', new THREE.SphereGeometry(0.007 * S, 8, 6), matBrass));
        animGroup.children[animGroup.children.length - 1].position.set(0, L.yBelt, -(evalBagRz(L.yBelt) + 0.014 * S));
        animGroup.add(markNamedPart(keeper));
        keeperGeo.dispose();

        const slingPts = [
            [-(evalBagRx(L.yLug) + 0.024 * S), L.yLug + 0.008 * S, 0],
            [-(L.rBelly * 0.92), L.bodyH + 0.068 * S, -L.rBellyZ * 0.42],
            [0, L.bodyH + 0.115 * S, -L.rBellyZ * 0.72],
            [L.rBelly * 0.92, L.bodyH + 0.068 * S, -L.rBellyZ * 0.42],
            [evalBagRx(L.yLug) + 0.024 * S, L.yLug + 0.008 * S, 0]
        ];
        const slingGeo = makeTaperedTube(slingPts, 0.010 * S, 20, 6, { profile: 'strap', aspect: 0.40 });
        animGroup.add(markNamedPart(makeMesh('water_bag_carry_sling', slingGeo, matTrim)));
        slingGeo.dispose();

        const clipPts = [
            [evalBagRx(L.yLug) + 0.028 * S, L.yLug - 0.006 * S, 0.004 * S],
            [evalBagRx(L.yLug) + 0.044 * S, L.yLug - 0.022 * S, 0.010 * S],
            [evalBagRx(L.yLug) + 0.036 * S, L.yLug - 0.048 * S, 0.008 * S],
            [evalBagRx(L.yLug) + 0.018 * S, L.yLug - 0.038 * S, 0.004 * S]
        ];
        const clipGeo = makeTaperedTube(clipPts, 0.0045 * S, 12, 6, { closed: true });
        animGroup.add(makeMesh('water_bag_belt_clip', clipGeo, matBrass));
        clipGeo.dispose();
    }

    if (hasCrestTag) {
        const crestZ = evalBagRz(L.yCrest) + 0.009 * S;
        const crestBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.005 * S], [L.rCrest * 1.14, -0.005 * S], [L.rCrest * 1.16, 0.004 * S],
            [L.rCrest * 1.02, 0.007 * S], [0, 0.006 * S]
        ], 18));
        const crestBezel = makeMesh('water_bag_crest_bezel', crestBezelGeo, matBrass);
        crestBezel.rotation.x = Math.PI * 0.5;
        crestBezel.position.set(0, L.yCrest, crestZ);
        animGroup.add(markNamedPart(crestBezel));
        crestBezelGeo.dispose();

        const crestPlateGeo = new THREE.CylinderGeometry(L.rCrest, L.rCrest, 0.006 * S, 18);
        const crestPlate = makeMesh('water_bag_crest_plate', crestPlateGeo, matTrim);
        crestPlate.rotation.x = Math.PI * 0.5;
        crestPlate.position.set(0, L.yCrest, crestZ + 0.004 * S);
        animGroup.add(crestPlate);
        crestPlateGeo.dispose();

        mountSurfaceDecal('water_bag_crest_decal', crestPlate, matCrestDecal, [L.rCrest * 1.76, L.rCrest * 1.76], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045, parent: animGroup
        });

        const patchGeo = makeRoundedBox(0.072 * S, 0.064 * S, 0.010 * S, 0.005 * S, 1, 2.3);
        const backPatch = makeMesh('water_bag_back_patch', patchGeo, matTrim);
        backPatch.position.set(0, L.yCrest + 0.012 * S, -(evalBagRz(L.yCrest + 0.012 * S) + 0.004 * S));
        animGroup.add(backPatch);
        patchGeo.dispose();

        const tagX = -(L.rBelly + 0.022 * S);
        const tagTopY = L.yLug - 0.012 * S;
        const tagCordGeo = makeTaperedTube([
            [-(evalBagRx(L.yLug) + 0.010 * S), L.yLug, 0],
            [tagX, tagTopY, 0.006 * S]
        ], 0.0032 * S, 8, 6);
        animGroup.add(makeMesh('water_bag_tag_cord', tagCordGeo, matCord));
        tagCordGeo.dispose();

        const tagGeo = makeRoundedBox(0.032 * S, 0.048 * S, 0.008 * S, 0.004 * S, 1, 2.4);
        const tagMesh = makeMesh('water_bag_leather_tag', tagGeo, matTrim);
        tagMesh.position.set(tagX, tagTopY - 0.024 * S, 0.006 * S);
        tagMesh.rotation.set(0.06, -0.24, 0.10);
        animGroup.add(markNamedPart(tagMesh));
        tagGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.bodyH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_water_bag_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}