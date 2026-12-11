// Asset: magic_carpet_tasseled | Pack: arabian_bazaar | OpenPoly3D V1.0 Recipe
// Sculpted undulating Arabian magic carpet with 4 skinned corner tassels, ornate 512px woven medallion,
// sandstone summoning plinth, and optional royal silk cushions & brass genie lamp.

export const meta = {
    id: 'magic_carpet_tasseled',
    name: 'Tasseled Magic Carpet',
    pack: 'arabian_bazaar',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['hover_mount', 'equippable_sockets', 'night_glow'],
    sceneTags: ['arabian', 'bazaar', 'carpet', 'magic', 'flying', 'tassel', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_crimson', options: ['royal_crimson', 'sapphire_night', 'emerald_sultan'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        carpetLength: { type: 'number', group: 'proportion', default: 2.2, min: 1.8, max: 2.6, step: 0.2 },
        hoverHeight: { type: 'number', group: 'proportion', default: 0.34, min: 0.16, max: 0.56, step: 0.08 },
        hasCushionAndLamp: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Royal Crimson Carpet',
            values: { colorway: 'royal_crimson', accentColor: '', carpetLength: 2.2, hoverHeight: 0.34, hasCushionAndLamp: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Bazaar Runner',
            values: { colorway: 'royal_crimson', accentColor: '', carpetLength: 1.8, hoverHeight: 0.16, hasCushionAndLamp: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Sultan Grand Cruiser',
            values: { colorway: 'emerald_sultan', accentColor: '', carpetLength: 2.6, hoverHeight: 0.56, hasCushionAndLamp: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Starlight Arcane Flight',
            values: { colorway: 'sapphire_night', accentColor: '#00E5FF', carpetLength: 2.2, hoverHeight: 0.42, hasCushionAndLamp: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Bare Sapphire Glider',
            values: { colorway: 'sapphire_night', accentColor: '#FF9E2C', carpetLength: 2.4, hoverHeight: 0.24, hasCushionAndLamp: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['arabian_spice_stall', 'genie_brass_lamp', 'desert_sandstone_arch', 'silk_bazaar_tent'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeLoftSurface,
        makeTaperedTube, makeSkinnedTube, makeShockwaveRingGeo,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, makeBonePivot, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_crimson', 'sapphire_night', 'emerald_sultan'], 'royal_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const carpetLength = clamp(options.carpetLength, 1.8, 2.6, 2.2);
    const hoverHeight = clamp(options.hoverHeight, 0.16, 0.56, 0.34);
    const hasCushionAndLamp = options.hasCushionAndLamp !== undefined ? Boolean(options.hasCushionAndLamp) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, carpetLength, hoverHeight, hasCushionAndLamp, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        royal_crimson: {
            carpet: '#A8263A', border: '#2D3A6E', silk: '#F2E2C4', cushion: '#7A2048',
            goldThread: '#E3B448', sandstone: '#D8BC8E', glow: '#FF9E2C'
        },
        sapphire_night: {
            carpet: '#24468E', border: '#6B2C6F', silk: '#E8E6F5', cushion: '#1E6E78',
            goldThread: '#E8C45A', sandstone: '#CBB48E', glow: '#00E5FF'
        },
        emerald_sultan: {
            carpet: '#1E6A4E', border: '#8E2B3A', silk: '#F5E8CC', cushion: '#A63A2E',
            goldThread: '#E5B94E', sandstone: '#DFC394', glow: '#FFBE42'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        carpetL: carpetLength * S,
        carpetW: (carpetLength * 0.62) * S,
        carpetThick: 0.068 * S,
        waveAmp: 0.055 * S,
        prowLift: 0.075 * S,
        hoverY: (0.14 + hoverHeight) * S,
        rPlinth: 0.68 * S,
        plinthH: 0.11 * S,
        tasselLen: 0.30 * S,
        rTasselBell: 0.044 * S,
        rPiping: 0.022 * S,
        rFringeBead: 0.015 * S,
        cushionW: 0.56 * S,
        cushionH: 0.14 * S,
        cushionD: 0.46 * S,
        rBolster: 0.088 * S,
        bolsterLen: 0.54 * S,
        rLamp: 0.078 * S,
        rCenser: 0.062 * S
    });

    const evalCarpetY = (z) => {
        const u = Math.max(-1, Math.min(1, z / (L.carpetL * 0.5)));
        const wave = Math.sin(u * Math.PI * 1.15) * L.waveAmp;
        const prow = u > 0 ? Math.pow(u, 2.2) * L.prowLift : -Math.pow(-u, 2.0) * (L.prowLift * 0.35);
        return wave + prow;
    };

    const matSandstone = makeMat('mat_carpet_plinth', 'stone_mineral', {
        color: pal.sandstone, roughness: 0.88, metalness: 0.02,
        microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matCarpet = makeMat('mat_carpet_fabric', 'primary_surface', {
        color: pal.carpet, roughness: 0.80, metalness: 0.02,
        microKind: 'cloth_fold', aoBottom: 0.72, aoTop: 1.04
    });
    const matBorder = makeMat('mat_carpet_border', 'secondary_trim', {
        color: pal.border, roughness: 0.74, metalness: 0.04,
        microKind: 'cloth_fold'
    });
    const matSilk = makeMat('mat_carpet_silk', 'cloth_accent', {
        color: pal.silk, roughness: 0.56, metalness: 0.04,
        microKind: 'cloth'
    });
    const matCushion = makeMat('mat_carpet_cushion', 'cloth_accent', {
        color: pal.cushion, roughness: 0.62, metalness: 0.04,
        microKind: 'cloth_fold'
    });
    const matGoldThread = makeMat('mat_carpet_gold_thread', 'secondary_trim', {
        color: pal.goldThread, roughness: 0.40, metalness: 0.24, hdrMetalness: 0.52,
        microKind: 'cloth'
    });
    const matBrass = makeMat('mat_carpet_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matArcane = makeMat('mat_carpet_arcane', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    registerMaterialEffect(matArcane, { pulseHz: 1.35, pulseAmpRange: [0.72, 1.32] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_carpet_fabric) matByName.mat_carpet_fabric.color.set(p.carpet);
        if (matByName.mat_carpet_border) matByName.mat_carpet_border.color.set(p.border);
        if (matByName.mat_carpet_silk) matByName.mat_carpet_silk.color.set(p.silk);
        if (matByName.mat_carpet_cushion) matByName.mat_carpet_cushion.color.set(p.cushion);
        if (matByName.mat_carpet_gold_thread) matByName.mat_carpet_gold_thread.color.set(p.goldThread);
        if (matByName.mat_carpet_plinth) matByName.mat_carpet_plinth.color.set(p.sandstone);
        if (matByName.mat_carpet_arcane) {
            matByName.mat_carpet_arcane.color.set(g);
            setDayEmissive(matByName.mat_carpet_arcane, g, 0.28);
            setNightEmissive(matByName.mat_carpet_arcane, g, 1.55);
        }
    });

    // ---- 1. Grounded Sandstone & Brass Summoning Plinth (y = 0) ----
    const plinthPts = [
        [0, 0],
        [L.rPlinth, 0],
        [L.rPlinth * 1.02, L.plinthH * 0.22],
        [L.rPlinth * 0.96, L.plinthH * 0.78],
        [L.rPlinth * 0.90, L.plinthH],
        [0, L.plinthH]
    ];
    const plinthBase = markNamedPart(makeMesh('carpet_plinth_base', bakeConvexEdgeHighlight(makeLatheProfile(plinthPts, lodSeg(24, 12))), matSandstone));
    animGroup.add(plinthBase);

    const brassRimPts = [
        [L.rPlinth * 0.86, L.plinthH * 0.62],
        [L.rPlinth * 0.99, L.plinthH * 0.66],
        [L.rPlinth * 0.99, L.plinthH * 0.90],
        [L.rPlinth * 0.90, L.plinthH * 1.06],
        [L.rPlinth * 0.83, L.plinthH * 1.06],
        [L.rPlinth * 0.82, L.plinthH * 0.72],
        [L.rPlinth * 0.86, L.plinthH * 0.62]
    ];
    const plinthRing = makeMesh('carpet_plinth_brass_ring', makeLatheProfile(brassRimPts, lodSeg(24, 12)), matBrass);
    animGroup.add(plinthRing);

    const plinthDecalMat = makeCanvasDecal('mat_plinth_medallion', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'desert_sunburst', {
            bgColor: pal.sandstone, primaryColor: '#D4A24C', accentColor: pal.border
        });
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = w * 0.018;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, 0, Math.PI * 2);
        ctx2d.stroke();
    }, { width: 512, height: 512, roughness: 0.52, metalness: 0.18, clipCircle: true });
    mountSurfaceDecal('carpet_plinth_sigil', plinthBase, plinthDecalMat, [L.rPlinth * 1.52, L.rPlinth * 1.52], {
        face: '+y', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // Subtle arcane levitation rings between plinth and carpet belly
    for (const [idx, frac, rFrac] of [[1, 0.36, 0.54], [2, 0.68, 0.40]]) {
        const ringGeo = makeShockwaveRingGeo(L.rPlinth * (rFrac - 0.045), L.rPlinth * rFrac, 0.018 * S, { radialSeg: lodSeg(24, 12), ringSeg: 2, waveCount: 8, waveAmp: 0.008 * S });
        const ringMesh = makeMesh(`carpet_hover_ring_${idx}`, ringGeo, matArcane, false);
        ringMesh.position.set(0, L.plinthH + (L.hoverY - L.plinthH) * frac, 0);
        ringMesh.userData.allowFloat = true;
        animGroup.add(ringMesh);
    }

    // ---- 2. Hovering Magic Carpet Root Pivot ----
    const carpetPivot = markNamedPart(mountPivotAtLocal('carpet_pivot', animGroup, [0, L.hoverY, 0], {
        role: 'hover_deck',
        kind: 'rigid_pivot',
        order: 'YXZ',
        axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-180, 180], z: [-22, 22] },
        idleMotion: { bobAmpMeters: 0.048 * S, bobHz: 0.75, swayAmpDeg: 2.2, swayHz: 0.55 }
    }));

    // Build custom plush rounded-edge carpet cross-section (16 points, CCw in XY)
    const halfW = L.carpetW * 0.5;
    const halfT = L.carpetThick * 0.5;
    const buildCarpetStation = (widthScale, camberY) => {
        const hw = halfW * widthScale;
        const pts = [];
        const steps = 16;
        for (let i = 0; i < steps; i++) {
            const a = (i / steps) * Math.PI * 2;
            const ca = Math.cos(a);
            const sa = Math.sin(a);
            const sx = Math.sign(ca) * Math.pow(Math.abs(ca), 0.38) * hw;
            const sy = Math.sign(sa) * Math.pow(Math.abs(sa), 0.58) * halfT;
            const edgeCurl = Math.pow(Math.abs(sx) / hw, 2.2) * camberY;
            pts.push([sx, sy + edgeCurl]);
        }
        return pts;
    };

    const stationCount = 11;
    const loftPath = [];
    const loftStations = [];
    for (let i = 0; i < stationCount; i++) {
        const t = i / (stationCount - 1);
        const z = -L.carpetL * 0.5 + t * L.carpetL;
        const y = evalCarpetY(z);
        const edgePinch = 1.0 - 0.035 * Math.pow(Math.abs(t * 2 - 1), 3);
        const camber = (0.018 + 0.014 * Math.sin(t * Math.PI)) * S;
        loftPath.push([0, y, z]);
        loftStations.push({ t, profile: buildCarpetStation(edgePinch, camber), scaleX: 1, scaleY: 1 });
    }

    const carpetDeckGeo = makeLoftSurface(loftPath, loftStations, {
        tubularSeg: lodSeg(22, 12), radialSeg: lodSeg(16, 10),
        normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
    });
    const carpetDeckMesh = markNamedPart(makeMesh('carpet_woven_body', carpetDeckGeo, matCarpet));
    carpetDeckMesh.userData.allowFloat = true;
    carpetPivot.add(carpetDeckMesh);

    // Ornate 512px woven Arabian rug medallion decal on top (+Y) and underside (-Y)
    const rugTopMat = makeCanvasDecal('mat_carpet_weave_top', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.carpet;
        ctx2d.fillRect(0, 0, w, h);

        // Outer royal border band
        const b1 = w * 0.045;
        ctx2d.strokeStyle = pal.border;
        ctx2d.lineWidth = w * 0.095;
        ctx2d.strokeRect(b1 + w * 0.047, b1 + w * 0.047, w - (b1 + w * 0.047) * 2, h - (b1 + w * 0.047) * 2);

        // Twin gold filigree pin-stripes
        ctx2d.strokeStyle = pal.goldThread;
        ctx2d.lineWidth = w * 0.014;
        ctx2d.strokeRect(w * 0.032, h * 0.032, w * 0.936, h * 0.936);
        ctx2d.strokeRect(w * 0.145, h * 0.145, w * 0.71, h * 0.71);

        // Repeating diamond border motif
        ctx2d.fillStyle = pal.silk;
        for (let i = 0; i < 10; i++) {
            const p = w * (0.10 + i * 0.088);
            for (const [dx, dy] of [[p, h * 0.09], [p, h * 0.91], [w * 0.09, p], [w * 0.91, p]]) {
                ctx2d.beginPath();
                ctx2d.moveTo(dx, dy - w * 0.022);
                ctx2d.lineTo(dx + w * 0.022, dy);
                ctx2d.lineTo(dx, dy + w * 0.022);
                ctx2d.lineTo(dx - w * 0.022, dy);
                ctx2d.closePath();
                ctx2d.fill();
            }
        }

        // Corner spandrels
        ctx2d.fillStyle = pal.border;
        for (const [cx, cy] of [[w * 0.15, h * 0.15], [w * 0.85, h * 0.15], [w * 0.15, h * 0.85], [w * 0.85, h * 0.85]]) {
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, w * 0.085, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.strokeStyle = pal.goldThread;
            ctx2d.lineWidth = w * 0.012;
            ctx2d.stroke();
        }

        // Center 8-pointed Rub el Hizb medallion
        ctx2d.save();
        ctx2d.translate(w * 0.5, h * 0.5);
        for (const rot of [0, Math.PI * 0.25]) {
            ctx2d.save();
            ctx2d.rotate(rot);
            ctx2d.fillStyle = pal.border;
            ctx2d.fillRect(-w * 0.165, -h * 0.165, w * 0.33, h * 0.33);
            ctx2d.strokeStyle = pal.goldThread;
            ctx2d.lineWidth = w * 0.018;
            ctx2d.strokeRect(-w * 0.165, -h * 0.165, w * 0.33, h * 0.33);
            ctx2d.restore();
        }
        ctx2d.fillStyle = pal.silk;
        ctx2d.beginPath();
        ctx2d.arc(0, 0, w * 0.082, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(0, 0, w * 0.036, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.restore();
    }, { width: 512, height: 512, roughness: 0.72, metalness: 0.08, transparent: false });

    const topDecal = mountSurfaceDecal('carpet_top_medallion_decal', carpetDeckMesh, rugTopMat, [L.carpetW * 0.90, L.carpetL * 0.90], {
        face: '+y', surfaceOffset: 0.005 * S, conformToSurface: true, conformSegX: 8, conformSegY: 12, parent: carpetPivot
    });
    if (topDecal) topDecal.userData.allowFloat = true;

    const botDecal = mountSurfaceDecal('carpet_bottom_weave_decal', carpetDeckMesh, rugTopMat, [L.carpetW * 0.86, L.carpetL * 0.86], {
        face: '-y', surfaceOffset: 0.005 * S, conformToSurface: true, conformSegX: 6, conformSegY: 10, parent: carpetPivot
    });
    if (botDecal) botDecal.userData.allowFloat = true;

    // ---- 3. Sculpted Gold-Braid Side Piping & Woven Fringe Headers ----
    for (const sgn of [-1, 1]) {
        const sidePts = [];
        for (let i = 0; i < stationCount; i++) {
            const t = i / (stationCount - 1);
            const z = -L.carpetL * 0.5 + t * L.carpetL;
            const edgePinch = 1.0 - 0.035 * Math.pow(Math.abs(t * 2 - 1), 3);
            const camber = (0.018 + 0.014 * Math.sin(t * Math.PI)) * S;
            sidePts.push([sgn * (halfW * edgePinch - 0.004 * S), evalCarpetY(z) + camber, z]);
        }
        const pipeGeo = makeTaperedTube(sidePts, L.rPiping, lodSeg(20, 10), lodSeg(8, 6));
        const pipeMesh = markNamedPart(makeMesh(`carpet_side_piping_${sgn > 0 ? 'l' : 'r'}`, pipeGeo, matGoldThread));
        pipeMesh.userData.allowFloat = true;
        carpetPivot.add(pipeMesh);
    }

    const beadGeo = makeLatheProfile([
        [0, -0.042 * S],
        [L.rFringeBead * 0.72, -0.036 * S],
        [L.rFringeBead, -0.012 * S],
        [L.rFringeBead * 0.75, 0.018 * S],
        [0, 0.024 * S]
    ], lodSeg(8, 6));

    for (const [endTag, zSign] of [['front', 1], ['rear', -1]]) {
        const zEdge = zSign * (L.carpetL * 0.5 - 0.008 * S);
        const yEdge = evalCarpetY(zEdge);
        const endPts = [];
        for (let k = 0; k <= 8; k++) {
            const u = -1 + (k / 8) * 2;
            const x = u * (halfW * 0.96);
            const curl = Math.pow(Math.abs(u), 2.2) * 0.018 * S;
            endPts.push([x, yEdge + curl, zEdge]);
        }
        const headerMesh = makeMesh(`carpet_hem_band_${endTag}`, makeTaperedTube(endPts, L.rPiping * 1.12, lodSeg(14, 8), lodSeg(8, 6)), matBorder);
        headerMesh.userData.allowFloat = true;
        carpetPivot.add(headerMesh);

        const fringeCount = 11;
        for (let f = 0; f < fringeCount; f++) {
            const u = -0.82 + (f / (fringeCount - 1)) * 1.64;
            const fx = u * (halfW * 0.94);
            const curl = Math.pow(Math.abs(u), 2.2) * 0.018 * S;
            const strand = makeMesh(`carpet_fringe_${endTag}_${f + 1}`, beadGeo, (f % 2 === 0) ? matGoldThread : matSilk);
            strand.position.set(fx, yEdge + curl - 0.012 * S, zEdge + zSign * 0.038 * S);
            strand.rotation.x = zSign > 0 ? 0.52 : -0.78;
            strand.userData.allowFloat = true;
            carpetPivot.add(strand);
        }
    }
    beadGeo.dispose();

    // ---- 4. Four Hero Skinned Corner Tassels (Grommet + Knot + Bell + Flowing Fringe) ----
    const grommetGeo = makeLatheProfile([
        [0, -0.018 * S],
        [0.036 * S, -0.018 * S],
        [0.046 * S, 0],
        [0.036 * S, 0.018 * S],
        [0, 0.018 * S]
    ], lodSeg(12, 8));

    const bellGeo = makeLatheProfile([
        [0, 0.022 * S],
        [0.024 * S, 0.016 * S],
        [0.028 * S, 0.0],
        [0.018 * S, -0.016 * S],
        [L.rTasselBell * 0.86, -0.032 * S],
        [L.rTasselBell, -0.068 * S],
        [L.rTasselBell * 0.88, -0.082 * S],
        [0, -0.082 * S]
    ], lodSeg(12, 8));

    const cornerDefs = [
        { tag: 'fl', sx: 1, sz: 1 },
        { tag: 'fr', sx: -1, sz: 1 },
        { tag: 'bl', sx: 1, sz: -1 },
        { tag: 'br', sx: -1, sz: -1 }
    ];

    for (const c of cornerDefs) {
        const cx = c.sx * (halfW * 0.95);
        const cz = c.sz * (L.carpetL * 0.49);
        const cy = evalCarpetY(cz) + 0.018 * S;

        const grommet = makeMesh(`tassel_grommet_${c.tag}`, grommetGeo, matBrass);
        grommet.position.set(cx, cy, cz);
        grommet.userData.allowFloat = true;
        carpetPivot.add(grommet);

        const tasselPivot = markNamedPart(makeBonePivot(`tassel_${c.tag}_pivot`, carpetPivot, [cx + c.sx * 0.028 * S, cy - 0.012 * S, cz + c.sz * 0.028 * S], {
            role: 'cloth_chain',
            kind: 'skinned_bone',
            order: 'XYZ',
            axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-28, 38], y: [-24, 24], z: [-28, 28] }
        }));

        const bellMesh = makeMesh(`tassel_bell_${c.tag}`, bellGeo, matBrass);
        bellMesh.userData.allowFloat = true;
        tasselPivot.add(bellMesh);

        const streamZ = -0.095 * S;
        const streamX = c.sx * 0.048 * S;
        const skirtPts = [
            [0, -0.055 * S, 0],
            [streamX * 0.38, -L.tasselLen * 0.42, streamZ * 0.35],
            [streamX * 0.78, -L.tasselLen * 0.76, streamZ * 0.72],
            [streamX, -L.tasselLen, streamZ]
        ];
        const skirtRadii = [L.rTasselBell * 0.78, L.rTasselBell * 1.12, L.rTasselBell * 0.92, L.rTasselBell * 0.36];
        const tasselRig = makeSkinnedTube(`tassel_skirt_${c.tag}`, skirtPts, skirtRadii, matGoldThread, {
            boneCount: 3, bonePrefix: `tassel_${c.tag}`, parent: tasselPivot,
            pinRoot: true, ignoreGroundAlign: true, tubularSeg: lodSeg(12, 8), radialSeg: lodSeg(10, 6)
        });
        tasselRig.mesh.userData.allowFloat = true;

        const tipGem = makeMesh(`tassel_tip_bead_${c.tag}`, makeLatheProfile([
            [0, -0.022 * S], [0.020 * S, 0], [0, 0.022 * S]
        ], lodSeg(8, 6)), matArcane, false);
        tipGem.position.set(tasselRig.tipLocalPos[0], tasselRig.tipLocalPos[1], tasselRig.tipLocalPos[2]);
        tipGem.userData.allowFloat = true;
        tasselRig.tipBone.add(tipGem);
    }
    grommetGeo.dispose();
    bellGeo.dispose();

    // ---- 5. Structure Knob: Royal Rider Cushion, Bolster & Asymmetric Brass Genie Lamp ----
    if (hasCushionAndLamp) {
        const cushZ = -0.14 * L.carpetL;
        const cushY = evalCarpetY(cushZ) + L.carpetThick * 0.5;

        const cushionMesh = markNamedPart(makeMesh('carpet_rider_cushion', makeRoundedBox(L.cushionW, L.cushionH, L.cushionD, 0.055 * S, 2, 2.3), matCushion));
        cushionMesh.position.set(0, cushY + L.cushionH * 0.44, cushZ);
        cushionMesh.userData.allowFloat = true;
        carpetPivot.add(cushionMesh);

        const cushionPiping = makeMesh('carpet_cushion_trim', makeRoundedBox(L.cushionW + 0.028 * S, 0.024 * S, L.cushionD + 0.028 * S, 0.012 * S, 2, 2.5), matGoldThread);
        cushionPiping.position.set(0, cushY + L.cushionH * 0.44, cushZ);
        cushionPiping.userData.allowFloat = true;
        carpetPivot.add(cushionPiping);

        const buttonMesh = makeMesh('carpet_cushion_button', makeLatheProfile([
            [0, 0], [0.044 * S, 0.004 * S], [0.048 * S, 0.016 * S], [0.028 * S, 0.026 * S], [0, 0.028 * S]
        ], lodSeg(12, 8)), matBrass);
        buttonMesh.position.set(0, cushY + L.cushionH * 0.86, cushZ);
        buttonMesh.userData.allowFloat = true;
        carpetPivot.add(buttonMesh);

        // Bolster pillow behind rider cushion
        const bolZ = -0.34 * L.carpetL;
        const bolY = evalCarpetY(bolZ) + L.carpetThick * 0.5 + L.rBolster * 0.82;
        const bolsterGeo = makeLatheProfile([
            [0, -L.bolsterLen * 0.5],
            [L.rBolster * 0.72, -L.bolsterLen * 0.48],
            [L.rBolster, -L.bolsterLen * 0.34],
            [L.rBolster * 1.04, 0],
            [L.rBolster, L.bolsterLen * 0.34],
            [L.rBolster * 0.72, L.bolsterLen * 0.48],
            [0, L.bolsterLen * 0.5]
        ], lodSeg(16, 10));
        const bolsterMesh = markNamedPart(makeMesh('carpet_bolster_pillow', bolsterGeo, matSilk));
        bolsterMesh.rotation.z = Math.PI * 0.5;
        bolsterMesh.position.set(0, bolY, bolZ);
        bolsterMesh.userData.allowFloat = true;
        carpetPivot.add(bolsterMesh);

        const bolCapGeo = makeLatheProfile([
            [0, -0.018 * S], [L.rBolster * 0.48, -0.012 * S], [L.rBolster * 0.36, 0.018 * S], [0, 0.026 * S]
        ], lodSeg(10, 6));
        for (const sgn of [-1, 1]) {
            const cap = makeMesh(`carpet_bolster_cap_${sgn > 0 ? 'l' : 'r'}`, bolCapGeo, matBrass);
            cap.rotation.z = -sgn * Math.PI * 0.5;
            cap.position.set(sgn * (L.bolsterLen * 0.5), bolY, bolZ);
            cap.userData.allowFloat = true;
            carpetPivot.add(cap);
        }
        bolCapGeo.dispose();

        // Asymmetric Hero Accent 1: Brass Genie Oil Lamp on front-right prow
        const lampZ = 0.28 * L.carpetL;
        const lampX = -0.24 * L.carpetW;
        const lampY = evalCarpetY(lampZ) + L.carpetThick * 0.5 - 0.006 * S;
        const lampGroup = new THREE.Group();
        lampGroup.name = 'carpet_genie_lamp_grp';
        lampGroup.position.set(lampX, lampY, lampZ);
        lampGroup.rotation.y = 0.44;
        carpetPivot.add(lampGroup);

        const lampBodyGeo = makeLatheProfile([
            [0, 0],
            [L.rLamp * 0.64, 0],
            [L.rLamp * 0.58, 0.018 * S],
            [L.rLamp * 0.34, 0.036 * S],
            [L.rLamp * 0.96, 0.072 * S],
            [L.rLamp * 1.05, 0.105 * S],
            [L.rLamp * 0.62, 0.145 * S],
            [L.rLamp * 0.36, 0.165 * S],
            [L.rLamp * 0.48, 0.184 * S],
            [L.rLamp * 0.14, 0.220 * S],
            [0, 0.238 * S]
        ], lodSeg(16, 10));
        const lampBody = markNamedPart(makeMesh('carpet_genie_lamp', lampBodyGeo, matBrass));
        lampBody.userData.allowFloat = true;
        lampGroup.add(lampBody);

        const lampSpout = makeMesh('carpet_lamp_spout', makeTaperedTube([
            [0, 0.092 * S, L.rLamp * 0.72],
            [0, 0.118 * S, L.rLamp * 1.55],
            [0, 0.158 * S, L.rLamp * 2.18]
        ], [0.028 * S, 0.018 * S, 0.011 * S], lodSeg(10, 6), lodSeg(8, 6)), matBrass);
        lampSpout.userData.allowFloat = true;
        lampGroup.add(lampSpout);

        const lampHandle = makeMesh('carpet_lamp_handle', makeTaperedTube([
            [0, 0.132 * S, -L.rLamp * 0.55],
            [0, 0.165 * S, -L.rLamp * 1.32],
            [0, 0.092 * S, -L.rLamp * 1.38],
            [0, 0.068 * S, -L.rLamp * 0.72]
        ], 0.013 * S, lodSeg(12, 8), lodSeg(8, 6)), matBrass);
        lampHandle.userData.allowFloat = true;
        lampGroup.add(lampHandle);

        const lampGem = makeMesh('carpet_lamp_ember', makeLatheProfile([
            [0, -0.018 * S], [0.016 * S, 0], [0, 0.024 * S]
        ], lodSeg(8, 6)), matArcane, false);
        lampGem.position.set(0, 0.168 * S, L.rLamp * 2.22);
        lampGem.userData.allowFloat = true;
        lampGroup.add(lampGem);

        // Asymmetric Hero Accent 2: Brass Incense Censer on rear-left corner
        const cenZ = -0.22 * L.carpetL;
        const cenX = 0.30 * L.carpetW;
        const cenY = evalCarpetY(cenZ) + L.carpetThick * 0.5 - 0.006 * S;
        const censerBody = markNamedPart(makeMesh('carpet_brass_censer', makeLatheProfile([
            [0, 0],
            [L.rCenser * 0.82, 0],
            [L.rCenser * 0.56, 0.028 * S],
            [L.rCenser, 0.078 * S],
            [L.rCenser * 0.92, 0.118 * S],
            [L.rCenser * 0.45, 0.165 * S],
            [0, 0.195 * S]
        ], lodSeg(14, 8)), matBrass));
        censerBody.position.set(cenX, cenY, cenZ);
        censerBody.userData.allowFloat = true;
        carpetPivot.add(censerBody);

        const censerCore = makeMesh('carpet_censer_glow', makeLatheProfile([
            [0, 0.058 * S], [L.rCenser * 0.96, 0.088 * S], [L.rCenser * 0.84, 0.118 * S], [0, 0.132 * S]
        ], lodSeg(12, 8)), matArcane, false);
        censerCore.position.set(cenX, cenY, cenZ);
        censerCore.userData.allowFloat = true;
        carpetPivot.add(censerCore);
    }

    // ---- 6. Standard Sockets & Analytical Colliders ----
    const seatY = evalCarpetY(-0.14 * L.carpetL) + L.carpetThick * 0.5 + (hasCushionAndLamp ? L.cushionH * 0.90 : 0.01 * S);
    addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth + 0.18 * S], [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('rider_seat', carpetPivot, [0, seatY, -0.14 * L.carpetL], [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('prop_prow', carpetPivot, [0.14 * L.carpetW, evalCarpetY(0.30 * L.carpetL) + L.carpetThick * 0.5 + 0.01 * S, 0.30 * L.carpetL], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('vfx_under', carpetPivot, [0, evalCarpetY(0) - L.carpetThick * 0.5 - 0.02 * S, 0], [0, 0, 0], { accepts: ['vfx_thruster', 'vfx_trail'] });

    addAutoCollider(plinthBase, { name: 'col_carpet_plinth', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(carpetDeckMesh, { name: 'col_carpet_deck', type: 'box', parentNode: carpetPivot, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}