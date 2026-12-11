// Asset: painted_ceramic_jar_shard | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Curved painted ceramic jar shard with intact rim lip, broken lug handle, wheel-thrown inner ribs, bisque fracture bevels, and optional kintsugi gold mend + excavation tag.
export const meta = {
    id: 'painted_ceramic_jar_shard',
    name: 'Painted Ceramic Jar Shard',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'archaeological_relic'],
    sceneTags: ['ceramic', 'pottery', 'shard', 'jar', 'relic', 'loot', 'pickup', 'painted', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        glazeStyle: { type: 'select', group: 'style', default: 'terracotta_cobalt', options: ['terracotta_cobalt', 'celadon_jade', 'obsidian_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shardHeight: { type: 'number', group: 'proportion', default: 0.42, min: 0.32, max: 0.54, step: 0.04 },
        hasKintsugiAndTag: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Terracotta Cobalt Relic', values: { glazeStyle: 'terracotta_cobalt', accentColor: '', shardHeight: 0.42, hasKintsugiAndTag: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Small Celadon Fragment', values: { glazeStyle: 'celadon_jade', accentColor: '', shardHeight: 0.32, hasKintsugiAndTag: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Grand Obsidian Kintsugi Shard', values: { glazeStyle: 'obsidian_gold', accentColor: '', shardHeight: 0.54, hasKintsugiAndTag: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Luminous Rune Glaze', values: { glazeStyle: 'terracotta_cobalt', accentColor: '#00E5FF', shardHeight: 0.44, hasKintsugiAndTag: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bare Celadon Rim Shard', values: { glazeStyle: 'celadon_jade', accentColor: '#FF9E2C', shardHeight: 0.40, hasKintsugiAndTag: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['golden_elixir_flask', 'ancient_amphora_jar', 'excavation_brush_kit', 'kintsugi_tea_bowl'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
        makeLoftSurface, makeTaperedTube, makeRoundedBox, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const glazeStyle = pick(options.glazeStyle, ['terracotta_cobalt', 'celadon_jade', 'obsidian_gold'], 'terracotta_cobalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shardHeight = clamp(options.shardHeight, 0.32, 0.54, 0.42);
    const hasKintsugiAndTag = options.hasKintsugiAndTag !== undefined ? Boolean(options.hasKintsugiAndTag) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ glazeStyle, accentColor, shardHeight, hasKintsugiAndTag, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        terracotta_cobalt: {
            glaze: '#EFE3CF', trim: '#285296', paintPrimary: '#244A8A', paintAccent: '#C95A36',
            bisque: '#B96B48', innerClay: '#A96344', gold: '#DFB04C', glow: '#FF9E2C', ground: '#C8A97E'
        },
        celadon_jade: {
            glaze: '#A8C8B4', trim: '#3D6E5C', paintPrimary: '#2A5546', paintAccent: '#E7D8B5',
            bisque: '#9E8C7A', innerClay: '#8F7E6D', gold: '#D8B35A', glow: '#00E5FF', ground: '#B9AE9A'
        },
        obsidian_gold: {
            glaze: '#2C313A', trim: '#9B3A3E', paintPrimary: '#D4A24C', paintAccent: '#C9424B',
            bisque: '#6F584A', innerClay: '#5E4A3E', gold: '#E8BD52', glow: '#FF3B6B', ground: '#8F8478'
        }
    };
    const pal = PALETTES[glazeStyle] || PALETTES.terracotta_cobalt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        shardH: shardHeight * S,
        rJar: 0.235 * S,
        wallThick: 0.022 * S,
        bedRadius: 0.165 * S,
        bedHeight: 0.044 * S,
        shardBaseY: 0.024 * S,
        shardTiltX: -0.16,
        decalW: 0.215 * S,
        decalH: 0.225 * S
    });

    const matGlaze = makeMat('mat_ceramic_glaze', 'primary_surface', {
        color: pal.glaze, roughness: 0.16, metalness: 0.05, clearcoat: 0.65, clearcoatRoughness: 0.14,
        aoMode: 'warm', weathering: roleProfile.weatheringPreset === 'worn' ? 'subtle' : roleProfile.weatheringPreset
    });
    const matTrimGlaze = makeMat('mat_ceramic_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.20, metalness: 0.08, clearcoat: 0.55, clearcoatRoughness: 0.18
    });
    const matBisque = makeMat('mat_ceramic_bisque', 'stone_mineral', {
        color: pal.bisque, roughness: 0.88, metalness: 0.0, microKind: 'stone', aoMode: 'warm'
    });
    const matInnerClay = makeMat('mat_ceramic_inner_clay', 'stone_mineral', {
        color: pal.innerClay, roughness: 0.82, metalness: 0.0, microKind: 'stone', aoMode: 'warm'
    });
    const matGold = makeMat('mat_kintsugi_gold', 'metal_hardware', {
        color: pal.gold, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlowCore = makeMat('mat_relic_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matGround = makeMat('mat_excavation_sand', 'stone_mineral', {
        color: pal.ground, roughness: 0.90, metalness: 0.0, microKind: 'stone', aoMode: 'warm'
    });
    const matTagPaper = makeMat('mat_specimen_tag', 'cloth_accent', {
        color: '#F2E5C9', roughness: 0.78, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matTwine = makeMat('mat_tag_twine', 'wood_natural', {
        color: '#8C6843', roughness: 0.80, metalness: 0.0, microKind: 'woven_basket'
    });

    const matMotifDecal = makeCanvasDecal('mat_jar_painted_motif', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        // Upper meander / wave band
        ctx.strokeStyle = pal.paintPrimary;
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.moveTo(28, 72);
        ctx.lineTo(w - 28, 72);
        ctx.moveTo(28, 134);
        ctx.lineTo(w - 28, 134);
        ctx.stroke();

        ctx.strokeStyle = pal.paintAccent;
        ctx.lineWidth = 7;
        for (let i = 0; i < 6; i++) {
            const cx = 66 + i * 76;
            ctx.beginPath();
            ctx.arc(cx, 103, 22, 0.2 * Math.PI, 1.8 * Math.PI);
            ctx.stroke();
        }

        // Central painted ceramic medallion (lotus & geometric ring)
        const mx = w * 0.50;
        const my = h * 0.52;
        ctx.strokeStyle = pal.paintPrimary;
        ctx.lineWidth = 12;
        ctx.beginPath();
        ctx.arc(mx, my, 106, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = pal.paintAccent;
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.arc(mx, my, 86, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = pal.paintPrimary;
        for (let k = 0; k < 8; k++) {
            const ang = (k / 8) * Math.PI * 2;
            ctx.save();
            ctx.translate(mx + Math.cos(ang) * 52, my + Math.sin(ang) * 52);
            ctx.rotate(ang);
            ctx.beginPath();
            ctx.ellipse(0, 0, 26, 13, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        }

        ctx.fillStyle = pal.paintAccent;
        ctx.beginPath();
        ctx.arc(mx, my, 24, 0, Math.PI * 2);
        ctx.fill();

        // Lower scalloped lotus-petal border
        ctx.strokeStyle = pal.paintPrimary;
        ctx.lineWidth = 9;
        ctx.beginPath();
        ctx.moveTo(46, h - 108);
        ctx.lineTo(w - 46, h - 108);
        ctx.stroke();
        for (let i = 0; i < 5; i++) {
            const px = 92 + i * 82;
            ctx.beginPath();
            ctx.moveTo(px - 32, h - 108);
            ctx.quadraticCurveTo(px, h - 42, px + 32, h - 108);
            ctx.stroke();
        }

        // Subtle glaze craquelure lines
        ctx.strokeStyle = 'rgba(58, 42, 30, 0.24)';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(95, 45);
        ctx.lineTo(175, 190);
        ctx.lineTo(140, 325);
        ctx.moveTo(175, 190);
        ctx.lineTo(310, 245);
        ctx.lineTo(390, 390);
        ctx.stroke();
    }, { size: 512, roughness: 0.18, metalness: 0.04, transparent: true, alphaTest: 0.12 });

    const matTagDecal = makeCanvasDecal('mat_specimen_tag_label', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#6A4E36';
        ctx.lineWidth = 8;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = '#3E2B1E';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('LOT 047-A', w * 0.5, h * 0.42, w - 48);
        ctx.font = 'bold 28px monospace';
        ctx.fillStyle = '#7A422B';
        ctx.fillText('CERAMIC', w * 0.5, h * 0.68, w - 48);
        ctx.fillText('ERA IV', w * 0.5, h * 0.85, w - 48);
    }, { width: 256, height: 192, roughness: 0.78, metalness: 0.0, transparent: true, alphaTest: 0.15 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.glazeStyle] || PALETTES.terracotta_cobalt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ceramic_glaze) matByName.mat_ceramic_glaze.color.set(p.glaze);
        if (matByName.mat_ceramic_trim) matByName.mat_ceramic_trim.color.set(p.trim);
        if (matByName.mat_ceramic_bisque) matByName.mat_ceramic_bisque.color.set(p.bisque);
        if (matByName.mat_ceramic_inner_clay) matByName.mat_ceramic_inner_clay.color.set(p.innerClay);
        if (matByName.mat_kintsugi_gold) matByName.mat_kintsugi_gold.color.set(p.gold);
        if (matByName.mat_excavation_sand) matByName.mat_excavation_sand.color.set(p.ground);
        if (matByName.mat_relic_glow) {
            matByName.mat_relic_glow.color.set(g);
            setDayEmissive(matByName.mat_relic_glow, g, 0.30);
            setNightEmissive(matByName.mat_relic_glow, g, 1.45);
        }
    });

    // 1. Grounded Excavation Sand / Terracotta Mound Base (sits cleanly at y = 0)
    const bedGeo = makeSmoothBlob(L.bedRadius, {
        wSeg: 18, hSeg: 12, amp: 0.09, freq: 2.6, scaleX: 1.16, scaleY: 0.28, scaleZ: 0.96, seed: 17
    });
    const bedMesh = markNamedPart(makeMesh('shard_ground_bed', bedGeo, matGround));
    bedMesh.position.set(0, L.bedHeight * 0.46, 0);
    animGroup.add(bedMesh);
    bedGeo.dispose();

    // 2. Hero Curved Painted Ceramic Jar Shard Assembly
    const shardHost = makeGroup('jar_shard_host');
    shardHost.position.set(0, L.shardBaseY, 0.015 * S);
    shardHost.rotation.set(L.shardTiltX, 0.06, -0.04);
    animGroup.add(shardHost);

    const zJarCenter = -L.rJar * 0.90;
    const evalJarR = (v) => {
        const belly = 0.75 + 0.29 * Math.sin(v * Math.PI * 0.86) - 0.13 * Math.pow(v, 2.2);
        const rimFlare = 0.075 * Math.pow(Math.max(0, (v - 0.80) / 0.20), 2);
        return L.rJar * (belly + rimFlare);
    };

    const fractureControl = [
        [0.00, -0.10, 0.18],
        [0.14, -0.26, 0.44],
        [0.32, -0.44, 0.64],
        [0.52, -0.58, 0.68],
        [0.72, -0.68, 0.60],
        [0.88, -0.62, 0.50],
        [1.00, -0.56, 0.46]
    ];
    const evalSpan = (v) => {
        for (let i = 0; i < fractureControl.length - 1; i++) {
            const a = fractureControl[i];
            const b = fractureControl[i + 1];
            if (v <= b[0] || i === fractureControl.length - 2) {
                const u = Math.max(0, Math.min(1, (v - a[0]) / Math.max(1e-5, b[0] - a[0])));
                return [a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
            }
        }
        return [-0.45, 0.45];
    };

    const evalJarPt = (v, ang, rOff = 0) => {
        const r = evalJarR(v) + rOff;
        return [r * Math.sin(ang), v * L.shardH, zJarCenter + r * Math.cos(ang)];
    };

    // Build curved watertight ceramic wall loft (vertical +Y path, right-handed N=+X, B=-Z, CCW Vec2)
    const arcSegs = 12;
    const loftPath = [];
    const loftStations = [];
    for (let i = 0; i < fractureControl.length; i++) {
        const v = fractureControl[i][0];
        const aMin = fractureControl[i][1];
        const aMax = fractureControl[i][2];
        const rOut = evalJarR(v);
        const rIn = rOut - L.wallThick;
        loftPath.push([0, v * L.shardH, 0]);
        const prof = [];
        for (let k = 0; k <= arcSegs; k++) {
            const ang = aMin + (aMax - aMin) * (k / arcSegs);
            const wx = rOut * Math.sin(ang);
            const wz = zJarCenter + rOut * Math.cos(ang);
            prof.push([wx, -wz]);
        }
        for (let k = arcSegs; k >= 0; k--) {
            const ang = aMin + (aMax - aMin) * (k / arcSegs);
            const wx = rIn * Math.sin(ang);
            const wz = zJarCenter + rIn * Math.cos(ang);
            prof.push([wx, -wz]);
        }
        loftStations.push({ t: v, profile: prof, scaleX: 1, scaleY: 1 });
    }

    const shardMainGeo = makeLoftSurface(loftPath, loftStations, {
        tubularSeg: 18, normalHint: [1, 0, 0], smoothCapNormals: false
    });
    const shardMainMesh = markNamedPart(makeMesh('jar_shard_main', shardMainGeo, matGlaze));
    shardHost.add(shardMainMesh);
    shardMainGeo.dispose();

    // Intact rolled ceramic jar mouth rim along top arc (v = 1.0)
    const [rimMin, rimMax] = evalSpan(1.0);
    const rimPts = [];
    for (let k = 0; k <= 10; k++) {
        const ang = rimMin + (rimMax - rimMin) * (k / 10);
        rimPts.push(evalJarPt(1.0, ang, -L.wallThick * 0.42));
    }
    const rimGeo = bakeConvexEdgeHighlight(makeTaperedTube(rimPts, L.wallThick * 0.84, 16, 10, { profile: 'round' }));
    const rimMesh = markNamedPart(makeMesh('jar_shard_rim_lip', rimGeo, matTrimGlaze));
    shardHost.add(rimMesh);
    rimGeo.dispose();

    // Raised slip-glaze shoulder collar ridge across outer jar belly (v = 0.78)
    const [shMin, shMax] = evalSpan(0.78);
    const shPts = [];
    for (let k = 0; k <= 10; k++) {
        const ang = (shMin + 0.04) + ((shMax - 0.04) - (shMin + 0.04)) * (k / 10);
        shPts.push(evalJarPt(0.78, ang, 0.003 * S));
    }
    const shoulderGeo = bakeConvexEdgeHighlight(makeTaperedTube(shPts, 0.0075 * S, 14, 6, { profile: 'd_trim' }));
    shardHost.add(makeMesh('jar_shard_shoulder_band', shoulderGeo, matTrimGlaze));
    shoulderGeo.dispose();

    // Exposed matte terracotta bisque fracture bevels along left (+ang), right (-ang), and bottom breaks
    const leftEdgePts = [];
    const rightEdgePts = [];
    for (let i = 0; i < fractureControl.length; i++) {
        const v = fractureControl[i][0];
        const [aMin, aMax] = [fractureControl[i][1], fractureControl[i][2]];
        leftEdgePts.push(evalJarPt(v, aMax, -L.wallThick * 0.46));
        rightEdgePts.push(evalJarPt(v, aMin, -L.wallThick * 0.46));
    }
    const fracLGeo = makeFaceted(makeTaperedTube(leftEdgePts, L.wallThick * 0.56, 14, 6, { profile: 'rect' }));
    shardHost.add(makeMesh('jar_shard_fracture_l', fracLGeo, matBisque));
    fracLGeo.dispose();

    const fracRGeo = makeFaceted(makeTaperedTube(rightEdgePts, L.wallThick * 0.56, 14, 6, { profile: 'rect' }));
    shardHost.add(makeMesh('jar_shard_fracture_r', fracRGeo, matBisque));
    fracRGeo.dispose();

    const [botMin, botMax] = evalSpan(0.03);
    const botPts = [
        evalJarPt(0.04, botMin, -L.wallThick * 0.45),
        evalJarPt(0.01, (botMin + botMax) * 0.5, -L.wallThick * 0.45),
        evalJarPt(0.04, botMax, -L.wallThick * 0.45)
    ];
    const fracBotGeo = makeFaceted(makeTaperedTube(botPts, L.wallThick * 0.52, 8, 6, { profile: 'rect' }));
    shardHost.add(makeMesh('jar_shard_fracture_bot', fracBotGeo, matBisque));
    fracBotGeo.dispose();

    // Broken ceramic jar ear-handle stub on upper-right shoulder (macro hero asymmetry)
    const hRootA = evalJarPt(0.84, -0.44, -0.004 * S);
    const hMid = evalJarPt(0.76, -0.52, 0.048 * S);
    const hSnap = evalJarPt(0.64, -0.50, 0.034 * S);
    const handleGeo = makeTaperedTube([hRootA, hMid, hSnap], [0.017 * S, 0.015 * S, 0.013 * S], 12, 8, {
        profile: 'strap', aspect: 1.45
    });
    const handleMesh = markNamedPart(makeMesh('jar_shard_handle_stub', handleGeo, matTrimGlaze));
    shardHost.add(handleMesh);
    handleGeo.dispose();

    const breakCapGeo = makeFaceted(makeRoundedBox(0.022 * S, 0.018 * S, 0.014 * S, 0.003 * S, 1, 2.2));
    const breakCap = makeMesh('jar_shard_handle_break', breakCapGeo, matBisque);
    breakCap.position.set(hSnap[0], hSnap[1] - 0.004 * S, hSnap[2] - 0.002 * S);
    breakCap.rotation.set(0.35, -0.45, 0.20);
    shardHost.add(breakCap);
    breakCapGeo.dispose();

    // Concave interior potter's-wheel throwing ribs (back_34 craftsmanship)
    for (const [idx, rv] of [0.34, 0.56, 0.76].entries()) {
        const [aMin, aMax] = evalSpan(rv);
        const ribPts = [];
        for (let k = 0; k <= 8; k++) {
            const ang = (aMin + 0.08) + ((aMax - 0.08) - (aMin + 0.08)) * (k / 8);
            ribPts.push(evalJarPt(rv, ang, -L.wallThick + 0.0015 * S));
        }
        const ribGeo = makeTaperedTube(ribPts, 0.0055 * S, 10, 6, { profile: 'd_trim' });
        shardHost.add(makeMesh(`jar_shard_inner_rib_${idx + 1}`, ribGeo, matInnerClay));
        ribGeo.dispose();
    }

    // Hand-painted glazed motif decal conformed to outer +Z ceramic surface
    mountSurfaceDecal('jar_shard_painted_motif', shardMainMesh, matMotifDecal, [L.decalW, L.decalH], {
        face: '+z', conformToSurface: 'auto', surfaceOffset: 0.0045 * S, offsetUV: [-0.008 * S, 0.025 * S], parent: shardHost
    });

    // 3. Companion Fallen Ceramic Chips & Terracotta Crumbs on Excavation Mound
    const chipConfigs = [
        { name: 'shard_chip_left', pos: [0.115 * S, L.bedHeight * 0.72, 0.055 * S], rot: [-0.32, 0.55, 0.24], w: 0.072 * S, h: 0.056 * S },
        { name: 'shard_chip_right', pos: [-0.105 * S, L.bedHeight * 0.68, 0.068 * S], rot: [-0.26, -0.62, -0.18], w: 0.062 * S, h: 0.048 * S }
    ];
    for (const cfg of chipConfigs) {
        const cGeo = makeRoundedBox(cfg.w, 0.011 * S, cfg.h, 0.003 * S, 1, 2.2, 0.82);
        const cMesh = makeMesh(cfg.name, cGeo, matGlaze);
        cMesh.position.set(cfg.pos[0], cfg.pos[1], cfg.pos[2]);
        cMesh.rotation.set(cfg.rot[0], cfg.rot[1], cfg.rot[2]);
        animGroup.add(cMesh);
        cGeo.dispose();
    }

    const pebbleOffsets = [
        [0.068 * S, L.bedHeight * 0.66, 0.112 * S, 0.015 * S],
        [-0.042 * S, L.bedHeight * 0.68, 0.118 * S, 0.013 * S],
        [0.088 * S, L.bedHeight * 0.62, -0.082 * S, 0.016 * S]
    ];
    for (const [pi, [px, py, pz, pr]] of pebbleOffsets.entries()) {
        const pGeo = makeFaceted(makeSmoothBlob(pr, { wSeg: 6, hSeg: 5, amp: 0.22, seed: 30 + pi }));
        const pMesh = makeMesh(`shard_pebble_${pi + 1}`, pGeo, matBisque);
        pMesh.position.set(px, py, pz);
        pMesh.rotation.set(rand() * 0.4, rand() * 3.1, rand() * 0.4);
        animGroup.add(pMesh);
        pGeo.dispose();
    }

    // Core energy pivot at painted medallion heart (drives subtle nightMode relic pulse)
    const medHeart = evalJarPt(0.55, -0.02, 0.005 * S);
    const corePivot = mountPivotAtLocal('core_pivot', shardHost, medHeart, {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y' }
    });
    const coreGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.012 * S, 0));
    const coreGem = markNamedPart(makeMesh('relic_medallion_core', coreGemGeo, matGlowCore, false));
    coreGem.scale.set(1.0, 1.0, 0.45);
    corePivot.add(coreGem);
    coreGemGeo.dispose();

    // 4. Optional Structure Knob: Kintsugi Gold Lacquer Veins, Brass Cradle & Specimen Tag
    if (hasKintsugiAndTag) {
        const veinMainPts = [
            evalJarPt(0.94, 0.14, 0.0025 * S),
            evalJarPt(0.74, 0.06, 0.0025 * S),
            evalJarPt(0.55, -0.02, 0.0025 * S),
            evalJarPt(0.36, 0.12, 0.0025 * S),
            evalJarPt(0.16, 0.04, 0.0025 * S)
        ];
        const veinMainGeo = bakeConvexEdgeHighlight(makeTaperedTube(veinMainPts, 0.0042 * S, 14, 6, { profile: 'd_trim' }));
        shardHost.add(markNamedPart(makeMesh('kintsugi_vein_main', veinMainGeo, matGold)));
        veinMainGeo.dispose();

        const veinBranchPts = [
            evalJarPt(0.55, -0.02, 0.0025 * S),
            evalJarPt(0.48, -0.22, 0.0025 * S),
            evalJarPt(0.42, -0.44, 0.0025 * S)
        ];
        const veinBranchGeo = bakeConvexEdgeHighlight(makeTaperedTube(veinBranchPts, 0.0036 * S, 10, 6, { profile: 'd_trim' }));
        shardHost.add(makeMesh('kintsugi_vein_branch', veinBranchGeo, matGold));
        veinBranchGeo.dispose();

        const veinBackPts = [
            evalJarPt(0.86, 0.10, -L.wallThick - 0.002 * S),
            evalJarPt(0.55, -0.02, -L.wallThick - 0.002 * S),
            evalJarPt(0.24, 0.06, -L.wallThick - 0.002 * S)
        ];
        const veinBackGeo = makeTaperedTube(veinBackPts, 0.0038 * S, 10, 6, { profile: 'd_trim' });
        shardHost.add(makeMesh('kintsugi_vein_back', veinBackGeo, matGold));
        veinBackGeo.dispose();

        // Localized night-glow gold lacquer nodes along the kintsugi seam
        const nodeGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);
        for (const [ni, np] of [evalJarPt(0.74, 0.06, 0.004 * S), evalJarPt(0.36, 0.12, 0.004 * S)].entries()) {
            const nMesh = makeMesh(`kintsugi_glow_node_${ni + 1}`, nodeGeo, matGlowCore, false);
            nMesh.position.set(np[0], np[1], np[2]);
            shardHost.add(nMesh);
        }
        nodeGeo.dispose();

        // Brass collector cradle strut bracing the concave rear face (back_34 detail)
        const rearAnchor = evalJarPt(0.46, 0.0, -L.wallThick - 0.002 * S);
        const cradleOffset = makeOffsetGroup(shardHost, 'cradle_rear_offset', [0, 0, 0], [0, 0, 0]);
        const footAnchor = [0, 0.010 * S, -0.105 * S];
        makeStrutBetween('cradle_rear_strut', footAnchor, rearAnchor, [0.007 * S, 0.006 * S], matGold, {
            embed: 0.012 * S, radialSeg: 8, parent: cradleOffset
        });

        const padGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.014 * S, 0.044 * S, 0.004 * S, 2, 2.3));
        const padMesh = makeMesh('cradle_base_pad', padGeo, matGold);
        padMesh.position.set(0, 0.014 * S, -0.102 * S);
        cradleOffset.add(padMesh);
        padGeo.dispose();

        for (const [si, sgn] of [-1, 1].entries()) {
            const clampPt = evalJarPt(0.46, sgn * 0.22, -L.wallThick - 0.003 * S);
            makeStrutBetween(`cradle_clamp_${si === 0 ? 'r' : 'l'}`, rearAnchor, clampPt, 0.005 * S, matGold, {
                embed: 0.008 * S, radialSeg: 6, parent: cradleOffset
            });
        }

        // Archaeological parchment specimen tag tethered to the broken handle stub
        const tagPos = [-0.142 * S, L.bedHeight * 0.78, 0.028 * S];
        const cordPts = [
            [hMid[0] - 0.004 * S, hMid[1] + L.shardBaseY - 0.010 * S, hMid[2] + 0.012 * S],
            [-0.148 * S, L.shardH * 0.42, 0.022 * S],
            [tagPos[0] + 0.010 * S, tagPos[1] + 0.006 * S, tagPos[2] - 0.012 * S]
        ];
        const cordGeo = makeTaperedTube(cordPts, 0.0032 * S, 10, 6, { profile: 'round' });
        animGroup.add(makeMesh('specimen_tag_cord', cordGeo, matTwine));
        cordGeo.dispose();

        const tagCardGeo = makeRoundedBox(0.072 * S, 0.007 * S, 0.052 * S, 0.002 * S, 1, 2.2);
        const tagCard = markNamedPart(makeMesh('specimen_tag_card', tagCardGeo, matTagPaper));
        tagCard.position.set(tagPos[0], tagPos[1], tagPos[2]);
        tagCard.rotation.set(0.08, 0.42, -0.12);
        animGroup.add(tagCard);
        tagCardGeo.dispose();

        mountSurfaceDecal('specimen_tag_decal', tagCard, matTagDecal, [0.064 * S, 0.044 * S], {
            face: '+y', surfaceOffset: 0.0022 * S, parent: tagCard
        });
    }

    addSocket('pickup_center', animGroup, [0, L.shardH * 0.48, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_ceramic_shard', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}