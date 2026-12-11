// Asset: optical_illusion_bridge | Pack: bridges_tunnels_pack | OpenPoly3D V1.0 Recipe
// Blueprint: 6m grid-locked Escher/Penrose optical illusion bridge with forced-perspective portal arches,
// raised isometric chevron walkway tiles, 512px Op-Art center medallion, and paradox truss substructure.

export const meta = {
    id: 'optical_illusion_bridge',
    name: 'Optical Illusion Bridge',
    pack: 'bridges_tunnels_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_road_6m', 'tiling_surface', 'optical_illusion_walkway'],
    sceneTags: ['bridge', 'optical_illusion', 'escher', 'penrose', 'paradox', 'modular', 'arch', 'puzzle'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'monument_pastel', options: ['monument_pastel', 'escher_monochrome', 'cyber_paradox'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        archHeight: { type: 'number', group: 'proportion', default: 1.15, min: 0.85, max: 1.45, step: 0.15 },
        tileCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 2 },
        hasIllusionArches: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Monument Paradox Span', values: { colorway: 'monument_pastel', accentColor: '', archHeight: 1.15, tileCount: 6, hasIllusionArches: true, nightMode: false } },
        compact_min: { label: 'Low Escher Walkway', values: { colorway: 'escher_monochrome', accentColor: '', archHeight: 0.85, tileCount: 4, hasIllusionArches: false, nightMode: false } },
        grand_max: { label: 'Grand Perspective Arch', values: { colorway: 'monument_pastel', accentColor: '#FF9E2C', archHeight: 1.45, tileCount: 8, hasIllusionArches: true, nightMode: false } },
        night_or_state: { label: 'Cyber Paradox Night', values: { colorway: 'cyber_paradox', accentColor: '#00E5FF', archHeight: 1.15, tileCount: 8, hasIllusionArches: true, nightMode: true } },
        alt_silhouette: { label: 'Open Monochrome Deck', values: { colorway: 'escher_monochrome', accentColor: '#FF3B6B', archHeight: 1.30, tileCount: 6, hasIllusionArches: false, nightMode: false } }
    },
    relatedAssets: ['impossible_penrose_staircase', 'floating_perspective_archway', 'escher_courtyard_plinth', 'mirror_labyrinth_tunnel'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeStrutBetween, makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['monument_pastel', 'escher_monochrome', 'cyber_paradox'], 'monument_pastel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const archHeight = clamp(options.archHeight, 0.85, 1.45, 1.15);
    const tileCount = clampInt(options.tileCount, 4, 8, 6);
    const hasIllusionArches = options.hasIllusionArches !== undefined ? Boolean(options.hasIllusionArches) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, archHeight, tileCount, hasIllusionArches, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        monument_pastel: {
            stone: '#DCE4EC', darkStone: '#4A5D73', tileLight: '#FFF6E5', tileDark: '#3A7CA5',
            metal: '#D4A24C', glass: '#8FD3F4', glow: '#FF9E2C'
        },
        escher_monochrome: {
            stone: '#CFD4DC', darkStone: '#2E333B', tileLight: '#F4F6F9', tileDark: '#3E4550',
            metal: '#B8C4D0', glass: '#9CB4C8', glow: '#FF3B6B'
        },
        cyber_paradox: {
            stone: '#2B3240', darkStone: '#181C24', tileLight: '#3B4659', tileDark: '#1E2430',
            metal: '#7D8DA3', glass: '#00E5FF', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.monument_pastel;
    const glowHex = resolveHex(accentColor, pal.glow);

    const deckH = 0.24;
    const curbH = 0.26;
    const L = strictLayout({
        snap: 6.0,
        roadW: 3.80,
        curbW: 0.56,
        deckH,
        curbH,
        archH: archHeight,
        deckBotY: archHeight,
        deckTopY: archHeight + deckH,
        parapetTopY: archHeight + deckH + curbH,
        pierW: 0.52,
        pierZ: 2.52,
        medallionR: 0.72,
        tileCount,
        hasIllusionArches
    });

    const matStone = makeMat('mat_bridge_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matDarkStone = makeMat('mat_bridge_dark_stone', 'secondary_trim', {
        color: pal.darkStone, roughness: 0.82, metalness: 0.04,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matTileLight = makeMat('mat_bridge_tile_light', 'primary_surface', {
        color: pal.tileLight, roughness: 0.56, metalness: 0.04
    });
    const matTileDark = makeMat('mat_bridge_tile_dark', 'cloth_accent', {
        color: pal.tileDark, roughness: 0.62, metalness: 0.06
    });
    const matMetal = makeMat('mat_bridge_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_bridge_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.12, metalness: 0.18,
        transparent: true, opacity: 0.48, side: THREE.FrontSide, depthWrite: false
    });
    const matGlow = makeMat('mat_bridge_prism_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    const matOpArtDecal = makeCanvasDecal('mat_bridge_opart_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rMax = w * 0.48;
        ctx.fillStyle = pal.darkStone;
        ctx.fillRect(0, 0, w, h);

        for (let ring = 6; ring >= 1; ring--) {
            const r = (rMax * ring) / 6;
            const segs = 12;
            for (let s = 0; s < segs; s++) {
                const a0 = (s / segs) * Math.PI * 2 + (ring % 2) * (Math.PI / segs);
                const a1 = ((s + 1) / segs) * Math.PI * 2 + (ring % 2) * (Math.PI / segs);
                ctx.beginPath();
                ctx.moveTo(cx, cy);
                ctx.arc(cx, cy, r, a0, a1);
                ctx.closePath();
                ctx.fillStyle = (s + ring) % 2 === 0 ? pal.tileLight : pal.tileDark;
                ctx.fill();
            }
        }

        const rTri = rMax * 0.48;
        const barW = rMax * 0.13;
        const pts = [0, 1, 2].map((i) => {
            const ang = -Math.PI * 0.5 + (i * Math.PI * 2) / 3;
            return [cx + Math.cos(ang) * rTri, cy + Math.sin(ang) * rTri];
        });
        const faceColors = [pal.tileLight, pal.metal, pal.darkStone];
        for (let i = 0; i < 3; i++) {
            const p0 = pts[i];
            const p1 = pts[(i + 1) % 3];
            const dx = p1[0] - p0[0];
            const dy = p1[1] - p0[1];
            const len = Math.hypot(dx, dy) || 1;
            const nx = -dy / len;
            const ny = dx / len;
            ctx.beginPath();
            ctx.moveTo(p0[0], p0[1]);
            ctx.lineTo(p1[0], p1[1]);
            ctx.lineTo(p1[0] + nx * barW, p1[1] + ny * barW);
            ctx.lineTo(p0[0] + nx * barW, p0[1] + ny * barW);
            ctx.closePath();
            ctx.fillStyle = faceColors[i];
            ctx.fill();
            ctx.strokeStyle = pal.darkStone;
            ctx.lineWidth = 4;
            ctx.stroke();
        }

        ctx.beginPath();
        ctx.arc(cx, cy, rMax * 0.96, 0, Math.PI * 2);
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = 10;
        ctx.stroke();
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.08, clipCircle: true, polygonOffset: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.monument_pastel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bridge_stone) matByName.mat_bridge_stone.color.set(p.stone);
        if (matByName.mat_bridge_dark_stone) matByName.mat_bridge_dark_stone.color.set(p.darkStone);
        if (matByName.mat_bridge_tile_light) matByName.mat_bridge_tile_light.color.set(p.tileLight);
        if (matByName.mat_bridge_tile_dark) matByName.mat_bridge_tile_dark.color.set(p.tileDark);
        if (matByName.mat_bridge_metal) matByName.mat_bridge_metal.color.set(p.metal);
        if (matByName.mat_bridge_glass) matByName.mat_bridge_glass.color.set(p.glass);
        if (matByName.mat_bridge_prism_glow) {
            matByName.mat_bridge_prism_glow.color.set(g);
            setDayEmissive(matByName.mat_bridge_prism_glow, g, 0.25);
            setNightEmissive(matByName.mat_bridge_prism_glow, g, 1.50);
        }
    });

    // 1. Primary 6m Modular Bridge Deck (flush Z seams)
    const deckGeo = makeRoundedBox(L.roadW, L.deckH, L.snap, 0.016, { segments: 1, smoothness: 2.5, flatAxes: ['z'] });
    const bridgeDeck = markNamedPart(makeMesh('bridge_main_deck', deckGeo, matStone));
    bridgeDeck.position.set(0, L.deckBotY + L.deckH * 0.5, 0);
    animGroup.add(bridgeDeck);
    deckGeo.dispose();

    const underSpineGeo = makeRoundedBox(L.roadW * 0.42, 0.14, L.snap, 0.014, { segments: 1, smoothness: 2.5, flatAxes: ['z'] });
    const underSpine = markNamedPart(makeMesh('bridge_under_keel', underSpineGeo, matDarkStone));
    underSpine.position.set(0, L.deckBotY - 0.06, 0);
    animGroup.add(underSpine);
    underSpineGeo.dispose();

    // Expansion joint metal strips near modular boundaries
    const jointGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.roadW - 0.08, 0.018, 0.10, 0.004, 1, 2.6));
    for (const jSgn of [-1, 1]) {
        const jTag = jSgn < 0 ? 'entry' : 'exit';
        const jMesh = markNamedPart(makeMesh(`bridge_expansion_joint_${jTag}`, jointGeo, matMetal));
        jMesh.position.set(0, L.deckTopY + 0.009, jSgn * 2.91);
        animGroup.add(jMesh);
    }
    jointGeo.dispose();

    // 2. Center Optical Illusion Medallion & 512px Op-Art Decal
    const medPoints = [];
    for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        medPoints.push([Math.cos(a) * L.medallionR, Math.sin(a) * L.medallionR]);
    }
    const medGeo = makeBeveledExtrude(medPoints, 0.026, 0.006, { axis: 'y', bevelSegments: 2 });
    const medallionMesh = markNamedPart(makeMesh('bridge_center_medallion', medGeo, matMetal));
    medallionMesh.position.set(0, L.deckTopY + 0.013, 0);
    animGroup.add(medallionMesh);
    medGeo.dispose();

    mountSurfaceDecal('bridge_opart_medallion_decal', medallionMesh, matOpArtDecal, [L.medallionR * 1.72, L.medallionR * 1.72], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });

    // 3. Raised Solid Op-Art Isometric Chevron Stepping Tiles (no polygonOffset, >= 0.014m)
    const halfTiles = Math.max(2, Math.floor(L.tileCount / 2));
    const zoneStart = L.medallionR + 0.24;
    const zoneEnd = 2.74;
    const tilePitch = (zoneEnd - zoneStart) / halfTiles;
    const chevronGeo = makeRoundedBox(1.18, 0.018, Math.min(0.28, tilePitch * 0.56), 0.005, 1, 2.5);
    const centerDiamondGeo = makeRoundedBox(0.32, 0.020, 0.32, 0.005, 1, 2.5);

    for (const zSgn of [-1, 1]) {
        const zTag = zSgn < 0 ? 'entry' : 'exit';
        for (let i = 0; i < halfTiles; i++) {
            const zc = zSgn * (zoneStart + (i + 0.5) * tilePitch);
            const matA = i % 2 === 0 ? matTileLight : matTileDark;
            const matB = i % 2 === 0 ? matTileDark : matTileLight;

            for (const xSgn of [-1, 1]) {
                const tile = makeMesh(`opart_chevron_${zTag}_${i + 1}_${xSgn > 0 ? 'l' : 'r'}`, chevronGeo, matA);
                tile.position.set(xSgn * 0.86, L.deckTopY + 0.009, zc);
                tile.rotation.y = xSgn * zSgn * 0.28;
                animGroup.add(tile);
            }
            const diamond = makeMesh(`opart_diamond_${zTag}_${i + 1}`, centerDiamondGeo, matB);
            diamond.position.set(0, L.deckTopY + 0.010, zc);
            diamond.rotation.y = Math.PI * 0.25;
            animGroup.add(diamond);
        }
    }
    chevronGeo.dispose();
    centerDiamondGeo.dispose();

    // 4. Sculpted Arch Substructure, Ground Footings & Paradox Counter-Struts
    const archSpanHalf = 2.48;
    const archThick = 0.22;
    const archPts = [];
    const archSegs = 12;
    for (let i = 0; i <= archSegs; i++) {
        const u = -1 + (2 * i) / archSegs;
        const zVal = u * archSpanHalf;
        const yVal = L.archH + 0.04;
        archPts.push([zVal, yVal]);
    }
    for (let i = archSegs; i >= 0; i--) {
        const u = -1 + (2 * i) / archSegs;
        const zVal = u * (archSpanHalf - 0.16);
        const yArch = Math.max(0.08, (L.archH - archThick) * (1 - u * u * 0.92));
        archPts.push([zVal, yArch]);
    }
    const archRibGeo = makeBeveledExtrude(archPts, 0.34, 0.022, { axis: 'x', bevelSegments: 2 });
    const pierGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW, L.archH + 0.08, 0.68, 0.022, 1, 2.5));
    const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW + 0.14, 0.16, 0.84, 0.020, 1, 2.5));
    const sideNicheGeo = makeRecessedPanel(0.14, L.archH * 0.54, 0.34, 0.045, 0.06, 0.008, { upAxis: '+x' });
    const sideNicheNegGeo = makeRecessedPanel(0.14, L.archH * 0.54, 0.34, 0.045, 0.06, 0.008, { upAxis: '-x' });
    const drainGeo = makeRecessedPanel(0.30, 0.05, 0.44, 0.036, 0.034, 0.006, { upAxis: '+y' });

    const sideCurbX = L.roadW * 0.5 + L.curbW * 0.5;
    const curbBaseGeo = makeRoundedBox(L.curbW, L.deckH + L.curbH + 0.04, L.snap, 0.016, { segments: 1, smoothness: 2.5, flatAxes: ['z'] });
    const curbCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.curbW + 0.06, 0.07, L.snap, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }));
    const railBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.06, 0.07, L.snap, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }));
    const balusterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.62, 0.14, 0.012, 1, 2.4));
    const finialPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.86, 0.24, 0.018, 1, 2.4));
    const prismGeo = makeFaceted(new THREE.OctahedronGeometry(0.09, 0));
    const lowerTieGeo = makeRoundedBox(L.roadW + L.curbW * 2 - 0.12, 0.12, 0.42, 0.016, 1, 2.5);

    for (const zSgn of [-1, 1]) {
        const tieBeam = markNamedPart(makeMesh(`bridge_ground_tie_${zSgn < 0 ? 'entry' : 'exit'}`, lowerTieGeo, matDarkStone));
        tieBeam.position.set(0, 0.06, zSgn * L.pierZ);
        animGroup.add(tieBeam);
    }

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const curbX = sgn * sideCurbX;

        // Flush side parapet curb wall & stepped coping cap
        const curbBase = markNamedPart(makeMesh(`bridge_parapet_base_${tag}`, curbBaseGeo, matDarkStone));
        curbBase.position.set(curbX, L.deckBotY - 0.04 + (L.deckH + L.curbH + 0.04) * 0.5, 0);
        animGroup.add(curbBase);

        const curbCap = markNamedPart(makeMesh(`bridge_parapet_cap_${tag}`, curbCapGeo, matStone));
        curbCap.position.set(curbX, L.parapetTopY + 0.035, 0);
        animGroup.add(curbCap);

        // Recessed deck-side drainage grates
        const drain = markNamedPart(makeMesh(`bridge_deck_drain_${tag}`, drainGeo, matMetal));
        drain.position.set(sgn * (L.roadW * 0.5 - 0.22), L.deckTopY - 0.016, sgn * 1.48);
        animGroup.add(drain);

        // Sculpted arch rib under each side
        const archRib = markNamedPart(makeMesh(`bridge_arch_rib_${tag}`, archRibGeo, matStone));
        archRib.position.set(curbX - sgn * 0.06, 0, 0);
        animGroup.add(archRib);

        // Paradox inverted-triangle truss struts beneath the arch
        makeStrutBetween(
            `paradox_truss_a_${tag}`,
            [curbX - sgn * 0.06, 0.14, -2.25],
            [curbX - sgn * 0.06, L.deckBotY - 0.04, 0],
            [0.055, 0.055], matMetal, { embed: 0.03, radialSeg: 8, parent: animGroup }
        );
        makeStrutBetween(
            `paradox_truss_b_${tag}`,
            [curbX - sgn * 0.06, 0.14, 2.25],
            [curbX - sgn * 0.06, L.deckBotY - 0.04, 0],
            [0.055, 0.055], matMetal, { embed: 0.03, radialSeg: 8, parent: animGroup }
        );
        makeStrutBetween(
            `paradox_truss_tie_${tag}`,
            [curbX - sgn * 0.06, L.archH * 0.42, -1.28],
            [curbX - sgn * 0.06, L.archH * 0.42, 1.28],
            [0.045, 0.045], matMetal, { embed: 0.03, radialSeg: 8, parent: animGroup }
        );

        // Twin ground piers with recessed optical shadow niches
        for (const zSgn of [-1, 1]) {
            const pTag = `${tag}_${zSgn < 0 ? 'entry' : 'exit'}`;
            const pier = markNamedPart(makeMesh(`bridge_pier_${pTag}`, pierGeo, matStone));
            pier.position.set(curbX, (L.archH + 0.08) * 0.5, zSgn * L.pierZ);
            animGroup.add(pier);

            const plinth = makeMesh(`bridge_pier_plinth_${pTag}`, plinthGeo, matDarkStone);
            plinth.position.set(curbX, 0.08, zSgn * L.pierZ);
            animGroup.add(plinth);

            const niche = makeMesh(`bridge_pier_niche_${pTag}`, sgn > 0 ? sideNicheGeo : sideNicheNegGeo, matDarkStone);
            niche.position.set(curbX + sgn * (L.pierW * 0.5 + 0.02), L.archH * 0.50, zSgn * L.pierZ);
            animGroup.add(niche);

            // Corner finial posts with glowing optical prism beacons
            const finial = markNamedPart(makeMesh(`bridge_finial_${pTag}`, finialPostGeo, matStone));
            finial.position.set(curbX, L.parapetTopY + 0.46, zSgn * 2.74);
            animGroup.add(finial);

            const prism = makeMesh(`bridge_beacon_prism_${pTag}`, prismGeo, matGlow, false);
            prism.position.set(curbX, L.parapetTopY + 0.99, zSgn * 2.74);
            animGroup.add(prism);

            const cradle = makeMesh(`bridge_prism_cradle_${pTag}`, makeRoundedBox(0.16, 0.05, 0.16, 0.008, 1, 2.5), matMetal);
            cradle.position.set(curbX, L.parapetTopY + 0.90, zSgn * 2.74);
            animGroup.add(cradle);
        }

        // Upper metallic optical-guide handrail & stepped Escher balusters
        const topRail = markNamedPart(makeMesh(`bridge_handrail_${tag}`, railBeamGeo, matMetal));
        topRail.position.set(curbX, L.parapetTopY + 0.72, 0);
        animGroup.add(topRail);

        const midRail = makeMesh(`bridge_midrail_${tag}`, railBeamGeo, matDarkStone);
        midRail.position.set(curbX, L.parapetTopY + 0.38, 0);
        animGroup.add(midRail);

        const balStep = 4.6 / (L.tileCount + 1);
        for (let b = 0; b < L.tileCount; b++) {
            const bz = -2.3 + (b + 1) * balStep;
            const bal = makeMesh(`bridge_baluster_${tag}_${b + 1}`, balusterGeo, b % 2 === 0 ? matStone : matTileDark);
            bal.position.set(curbX, L.parapetTopY + 0.37, bz);
            animGroup.add(bal);
        }
    }

    // 5. Optional Forced-Perspective Penrose Overhead Portal Arches (structure knob)
    if (L.hasIllusionArches) {
        const portalZs = [-1.85, 0.0, 1.85];
        const portalHeights = [2.65, 2.48, 2.32];
        const portalWidths = [sideCurbX * 2, sideCurbX * 2 - 0.16, sideCurbX * 2 - 0.32];
        const glassPaneGeo = makeRoundedBox(0.32, 0.32, 0.03, 0.006, 1, 2.4);

        for (let p = 0; p < portalZs.length; p++) {
            const pz = portalZs[p];
            const pH = portalHeights[p];
            const halfW = portalWidths[p] * 0.5;
            const baseY = L.parapetTopY + 0.04;
            const topY = baseY + pH;

            const pillarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, pH, 0.24, 0.018, 1, 2.5));
            const lintelGeo = bakeConvexEdgeHighlight(makeRoundedBox(halfW * 2 + 0.36, 0.24, 0.26, 0.018, 1, 2.5));
            const subLintelGeo = makeRoundedBox(halfW * 2 - 0.24, 0.10, 0.16, 0.010, 1, 2.5);

            for (const sgn of [-1, 1]) {
                const pTag = `${p + 1}_${sgn > 0 ? 'l' : 'r'}`;
                const pillar = markNamedPart(makeMesh(`illusion_portal_pillar_${pTag}`, pillarGeo, matStone));
                pillar.position.set(sgn * halfW, baseY + pH * 0.5, pz);
                animGroup.add(pillar);

                // Angled Penrose optical knee-brace struts
                makeStrutBetween(
                    `illusion_portal_brace_${pTag}`,
                    [sgn * halfW, topY - 0.62, pz],
                    [sgn * (halfW - 0.68), topY - 0.06, pz],
                    [0.05, 0.05], matMetal, { embed: 0.03, radialSeg: 8, parent: animGroup }
                );

                // Translucent optical lens diamond set in the knee corner
                const pane = makeMesh(`illusion_portal_lens_${pTag}`, glassPaneGeo, matGlass, false);
                pane.position.set(sgn * (halfW - 0.28), topY - 0.28, pz);
                pane.rotation.z = Math.PI * 0.25;
                animGroup.add(pane);
            }

            const lintel = markNamedPart(makeMesh(`illusion_portal_lintel_${p + 1}`, lintelGeo, matDarkStone));
            lintel.position.set(0, topY, pz);
            animGroup.add(lintel);

            const subLintel = makeMesh(`illusion_portal_sublintel_${p + 1}`, subLintelGeo, matMetal);
            subLintel.position.set(0, topY - 0.16, pz);
            animGroup.add(subLintel);

            const keyPrism = makeMesh(`illusion_portal_keystone_${p + 1}`, prismGeo, matGlow, false);
            keyPrism.position.set(0, topY + 0.18, pz);
            animGroup.add(keyPrism);

            pillarGeo.dispose();
            lintelGeo.dispose();
            subLintelGeo.dispose();
        }
        glassPaneGeo.dispose();
    }

    archRibGeo.dispose();
    pierGeo.dispose();
    plinthGeo.dispose();
    sideNicheGeo.dispose();
    sideNicheNegGeo.dispose();
    drainGeo.dispose();
    curbBaseGeo.dispose();
    curbCapGeo.dispose();
    railBeamGeo.dispose();
    balusterGeo.dispose();
    finialPostGeo.dispose();
    prismGeo.dispose();
    lowerTieGeo.dispose();

    // 6. Standard Sockets & Analytical Colliders
    addSocket('entry_port', animGroup, [0, L.deckTopY, -L.snap * 0.5], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.deckTopY, L.snap * 0.5], [0, 0, 0], { accepts: ['road_port'] });

    addAutoCollider(bridgeDeck, { name: 'col_bridge_deck', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(animGroup, { name: 'col_bridge_bounds', type: 'box', parentNode: animGroup, layer: 'architecture' });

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