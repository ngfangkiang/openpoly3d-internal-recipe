// Asset: racing_track_chicane | Pack: racing_pack | OpenPoly3D V1.0 Recipe
// Modular 8.0m x 8.0m motorsport S-curve chicane with apex kerbs, tire walls & timing gantry
// Archetype: road_track_bridge | RigClass: static_diorama | AlignMode: locked

export const meta = {
    id: 'racing_track_chicane',
    name: 'Racing Track Chicane',
    pack: 'racing_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 8.0,
    placement: { surface: 'floor', clearanceRadius: 4.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_track_8m', 'tiling_surface'],
    sceneTags: ['racing', 'track', 'chicane', 'motorsport', 'kerb', 'modular'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'gp_classic', options: ['gp_classic', 'night_circuit', 'desert_rally'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        kerbHeight: { type: 'number', group: 'proportion', default: 0.14, min: 0.10, max: 0.20, step: 0.02 },
        tireStackCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasGantry: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Grand Prix Chicane', values: { colorway: 'gp_classic', accentColor: '', kerbHeight: 0.14, tireStackCount: 3, hasGantry: true, nightMode: false } },
        compact_min: { label: 'Open Club Chicane', values: { colorway: 'gp_classic', accentColor: '', kerbHeight: 0.10, tireStackCount: 2, hasGantry: false, nightMode: false } },
        grand_max: { label: 'Endurance Pro Chicane', values: { colorway: 'desert_rally', accentColor: '', kerbHeight: 0.20, tireStackCount: 4, hasGantry: true, nightMode: false } },
        night_or_state: { label: 'Night Circuit Chicane', values: { colorway: 'night_circuit', accentColor: '#00E5FF', kerbHeight: 0.16, tireStackCount: 3, hasGantry: true, nightMode: true } },
        alt_silhouette: { label: 'Desert Rally S-Bend', values: { colorway: 'desert_rally', accentColor: '#FF9E2C', kerbHeight: 0.18, tireStackCount: 4, hasGantry: false, nightMode: false } }
    },
    relatedAssets: ['racing_track_straight', 'racing_track_hairpin', 'racing_pit_lane_garage', 'racing_start_finish_gantry'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile, makeMat, makeMesh, makeRoundedBox,
        makeBeveledExtrude, makeRecessedPanel, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['gp_classic', 'night_circuit', 'desert_rally'], 'gp_classic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const kerbHeight = clamp(options.kerbHeight, 0.10, 0.20, 0.14);
    const tireStackCount = clampInt(options.tireStackCount, 2, 4, 3);
    const hasGantry = options.hasGantry !== undefined ? Boolean(options.hasGantry) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, kerbHeight, tireStackCount, hasGantry, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        gp_classic: {
            asphalt: '#2E333B', verge: '#4A8E43', island: '#3E7D3A',
            kerbA: '#C93B4B', kerbB: '#F4F6F9', line: '#F4F6F9',
            bollard: '#FF9E2C', tireA: '#C93B4B', tireB: '#262B33',
            metal: '#B8C4D0', gantry: '#3A414A', glow: '#FF9E2C'
        },
        night_circuit: {
            asphalt: '#1F242D', verge: '#363E4B', island: '#2B323E',
            kerbA: '#2F6FD6', kerbB: '#EEF5FB', line: '#EEF5FB',
            bollard: '#00E5FF', tireA: '#2F6FD6', tireB: '#232830',
            metal: '#9AA8B8', gantry: '#28303B', glow: '#00E5FF'
        },
        desert_rally: {
            asphalt: '#3A3B3F', verge: '#D2B17A', island: '#C49F64',
            kerbA: '#D95D39', kerbB: '#FFF6E5', line: '#F2C94C',
            bollard: '#E63946', tireA: '#D95D39', tireB: '#2B2B2E',
            metal: '#A6ADB8', gantry: '#4A433D', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.gp_classic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        snap: 8.0,
        asphaltW: 6.2,
        vergeW: 0.9,
        deckH: 0.22,
        vergeH: 0.26,
        kerbH: kerbHeight,
        gantryH: 3.45,
        rTireMajor: 0.21,
        rTireTube: 0.085,
        rBollard: 0.065,
        tireStacks: tireStackCount,
        hasGantry
    });

    const matAsphalt = makeMat('mat_track_asphalt', 'stone_mineral', {
        color: pal.asphalt, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matVerge = makeMat('mat_track_verge', 'stone_mineral', {
        color: pal.verge, roughness: 0.90, metalness: 0.01
    });
    const matIsland = makeMat('mat_chicane_island', 'stone_mineral', {
        color: pal.island, roughness: 0.86, metalness: 0.01
    });
    const matKerbA = makeMat('mat_kerb_primary', 'primary_surface', {
        color: pal.kerbA, roughness: 0.58, metalness: 0.04
    });
    const matKerbB = makeMat('mat_kerb_secondary', 'secondary_trim', {
        color: pal.kerbB, roughness: 0.56, metalness: 0.04
    });
    const matLine = makeMat('mat_track_line', 'secondary_trim', {
        color: pal.line, roughness: 0.54, metalness: 0.02
    });
    const matBollard = makeMat('mat_apex_bollard', 'primary_surface', {
        color: pal.bollard, roughness: 0.44, metalness: 0.06
    });
    const matTireA = makeMat('mat_tire_accent', 'secondary_trim', {
        color: pal.tireA, roughness: 0.78, metalness: 0.03, microTexture: true, microKind: 'rubber'
    });
    const matTireB = makeMat('mat_tire_rubber', 'secondary_trim', {
        color: pal.tireB, roughness: 0.84, metalness: 0.02, microTexture: true, microKind: 'rubber'
    });
    const matMetal = makeMat('mat_track_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGantry = makeMat('mat_gantry_steel', 'metal_hardware', {
        color: pal.gantry, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
    });
    const matGlow = makeMat('mat_track_led', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const decalTrackLine = makeCanvasDecal('decal_chicane_skidmarks', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const drawTireTrace = (offsetX, alpha, lw) => {
            ctx.save();
            ctx.strokeStyle = `rgba(18, 20, 24, ${alpha})`;
            ctx.lineWidth = lw;
            ctx.lineCap = 'round';
            ctx.beginPath();
            for (let i = 0; i <= 48; i++) {
                const t = i / 48;
                const u = t * 2 - 1;
                const sway = Math.sin(Math.PI * u) * Math.pow(Math.cos(Math.PI * 0.5 * u), 2);
                const px = w * 0.5 + sway * w * 0.23 + offsetX;
                const py = t * h;
                if (i === 0) ctx.moveTo(px, py);
                else ctx.lineTo(px, py);
            }
            ctx.stroke();
            ctx.restore();
        };
        drawTireTrace(-w * 0.055, 0.36, 18);
        drawTireTrace(w * 0.055, 0.36, 18);
        drawTireTrace(-w * 0.055, 0.20, 32);
        drawTireTrace(w * 0.055, 0.20, 32);

        ctx.fillStyle = 'rgba(244, 246, 249, 0.85)';
        for (const yFrac of [0.06, 0.94]) {
            ctx.fillRect(w * 0.36, h * yFrac - 5, w * 0.28, 10);
        }
    }, { width: 512, height: 512, roughness: 0.88, metalness: 0.02, polygonOffset: true });

    const decalGantryBanner = makeCanvasDecal('decal_gantry_banner', (ctx, w, h) => {
        ctx.fillStyle = '#1B2029';
        ctx.fillRect(0, 0, w, h);
        const sq = 16;
        for (let r = 0; r < h / sq; r++) {
            for (let c = 0; c < 4; c++) {
                ctx.fillStyle = (r + c) % 2 === 0 ? '#F4F6F9' : '#1B2029';
                ctx.fillRect(c * sq, r * sq, sq, sq);
                ctx.fillRect(w - (c + 1) * sq, r * sq, sq, sq);
            }
        }
        ctx.fillStyle = '#C93B4B';
        ctx.fillRect(64, 0, w - 128, 12);
        ctx.fillRect(64, h - 12, w - 128, 12);
        ctx.fillStyle = '#F4F6F9';
        ctx.font = 'bold 44px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CHICANE · S-APEX', w * 0.5, h * 0.44, w - 160);
        ctx.fillStyle = '#FF9E2C';
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('SECTOR 02  ·  CAUTION', w * 0.5, h * 0.76, w - 180);
    }, { width: 512, height: 128, roughness: 0.45, metalness: 0.08, transparent: false, polygonOffset: true });

    const decalChevron = makeCanvasDecal('decal_chevron_board', (ctx, w, h) => {
        ctx.fillStyle = '#1B2029';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#F2C94C';
        for (let i = 0; i < 3; i++) {
            const ox = 26 + i * 74;
            ctx.beginPath();
            ctx.moveTo(ox, 16);
            ctx.lineTo(ox + 36, 16);
            ctx.lineTo(ox + 64, h * 0.5);
            ctx.lineTo(ox + 36, h - 16);
            ctx.lineTo(ox, h - 16);
            ctx.lineTo(ox + 28, h * 0.5);
            ctx.closePath();
            ctx.fill();
        }
    }, { width: 256, height: 128, roughness: 0.42, metalness: 0.06, transparent: false, polygonOffset: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.gp_classic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_track_asphalt) matByName.mat_track_asphalt.color.set(p.asphalt);
        if (matByName.mat_track_verge) matByName.mat_track_verge.color.set(p.verge);
        if (matByName.mat_chicane_island) matByName.mat_chicane_island.color.set(p.island);
        if (matByName.mat_kerb_primary) matByName.mat_kerb_primary.color.set(p.kerbA);
        if (matByName.mat_kerb_secondary) matByName.mat_kerb_secondary.color.set(p.kerbB);
        if (matByName.mat_track_line) matByName.mat_track_line.color.set(p.line);
        if (matByName.mat_apex_bollard) matByName.mat_apex_bollard.color.set(p.bollard);
        if (matByName.mat_tire_accent) matByName.mat_tire_accent.color.set(p.tireA);
        if (matByName.mat_tire_rubber) matByName.mat_tire_rubber.color.set(p.tireB);
        if (matByName.mat_track_metal) matByName.mat_track_metal.color.set(p.metal);
        if (matByName.mat_gantry_steel) matByName.mat_gantry_steel.color.set(p.gantry);
        if (matByName.mat_track_led) {
            matByName.mat_track_led.color.set(g);
            setDayEmissive(matByName.mat_track_led, g, 0.25);
            setNightEmissive(matByName.mat_track_led, g, 1.55);
        }
    });

    // Primary Deck & Seamless Modular Verges (8.0m x 8.0m locked, flatAxes: ['z'])
    const asphaltDeck = markNamedPart(makeMesh(
        'track_asphalt_deck',
        makeRoundedBox(L.asphaltW, L.deckH, L.snap, 0.015, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }),
        matAsphalt
    ));
    asphaltDeck.position.set(0, L.deckH * 0.5, 0);
    animGroup.add(asphaltDeck);

    mountSurfaceDecal('track_skidmark_decal', asphaltDeck, decalTrackLine, [L.asphaltW * 0.92, L.snap * 0.94], {
        face: '+y', surfaceOffset: 0.0045
    });

    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08, 0.62, 0.08, 0.010, 1, 2.5));
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.07, 0.24, L.snap, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }));
    const drainGeo = makeRecessedPanel(0.38, 0.05, 0.56, 0.04, 0.036, 0.006, { upAxis: '+y' });
    const catEyeGeo = makeRoundedBox(0.09, 0.024, 0.09, 0.006, 1, 2.5);
    const lineEndGeo = makeRoundedBox(0.11, 0.020, 1.15, 0.004, { segments: 1, smoothness: 2.5, flatAxes: ['z'] });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const vx = sgn * (L.asphaltW * 0.5 + L.vergeW * 0.5);
        const verge = markNamedPart(makeMesh(
            `track_verge_${tag}`,
            makeRoundedBox(L.vergeW, L.vergeH, L.snap, 0.018, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }),
            matVerge
        ));
        verge.position.set(vx, L.vergeH * 0.5, 0);
        animGroup.add(verge);

        // Armco outer steel guardrails flush to z = ±4.0m
        const gx = sgn * (L.snap * 0.5 - 0.14);
        for (const pz of [-3.2, -1.6, 0, 1.6, 3.2]) {
            const post = makeMesh(`armco_post_${tag}_${pz}`, postGeo, matMetal);
            post.position.set(gx, L.vergeH + 0.28, pz);
            animGroup.add(post);
        }
        const rail = markNamedPart(makeMesh(`armco_beam_${tag}`, railGeo, matMetal));
        rail.position.set(gx - sgn * 0.045, L.vergeH + 0.44, 0);
        animGroup.add(rail);

        // Recessed trackside storm drains at entry/exit
        const drain = markNamedPart(makeMesh(`track_storm_drain_${tag}`, drainGeo, matMetal));
        drain.position.set(sgn * (L.asphaltW * 0.5 - 0.26), L.deckH - 0.018, -sgn * 3.35);
        animGroup.add(drain);

        // Raised solid track-limit lines at modular entry/exit seams (no polygonOffset)
        for (const zEnd of [-3.42, 3.42]) {
            const ln = makeMesh(`track_edge_line_${tag}_${zEnd > 0 ? 'exit' : 'entry'}`, lineEndGeo, matLine);
            ln.position.set(sgn * (L.asphaltW * 0.5 - 0.16), L.deckH + 0.006, zEnd);
            animGroup.add(ln);
        }
    }

    // Dual S-Curve Chicane Apex Islands + Alternating Red/White Apex Kerbs + Sausage Bollards
    const kerbBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42, L.kerbH + 0.02, 0.46, 0.022, 1, 2.4));
    const sausageGeo = makeRoundedBox(0.18, 0.09, 0.34, 0.032, 1, 2.6);
    const bollardGeo = new THREE.CylinderGeometry(L.rBollard * 0.78, L.rBollard, 0.34, 8);
    const exitKerbGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36, L.kerbH * 0.75 + 0.02, 0.48, 0.018, 1, 2.4));

    const islandSpecs = [
        { tag: 'entry_r', sgn: -1, zCenter: -1.65 },
        { tag: 'exit_l', sgn: 1, zCenter: 1.65 }
    ];

    for (const spec of islandSpecs) {
        const edgeX = spec.sgn * (L.asphaltW * 0.5);
        const protrude = 1.68;
        const halfLenZ = 1.48;
        const islandPts = [
            [edgeX, spec.zCenter - halfLenZ],
            [edgeX - spec.sgn * (protrude * 0.42), spec.zCenter - halfLenZ * 0.84],
            [edgeX - spec.sgn * (protrude * 0.88), spec.zCenter - halfLenZ * 0.44],
            [edgeX - spec.sgn * protrude, spec.zCenter],
            [edgeX - spec.sgn * (protrude * 0.88), spec.zCenter + halfLenZ * 0.44],
            [edgeX - spec.sgn * (protrude * 0.42), spec.zCenter + halfLenZ * 0.84],
            [edgeX, spec.zCenter + halfLenZ]
        ];
        const islandH = L.kerbH * 0.78;
        const islandGeo = makeBeveledExtrude(islandPts, islandH, 0.02, { axis: 'y', bevelSegments: 2 });
        const islandMesh = markNamedPart(makeMesh(`chicane_island_${spec.tag}`, islandGeo, matIsland));
        islandMesh.position.set(0, L.deckH + islandH * 0.5 - 0.01, 0);
        animGroup.add(islandMesh);

        // 7 alternating chamfered red/white apex kerb blocks wrapping the inner rim
        const kerbCount = 7;
        for (let i = 0; i < kerbCount; i++) {
            const t = i / (kerbCount - 1);
            const ang = (t - 0.5) * Math.PI * 0.88;
            const kx = edgeX - spec.sgn * (Math.cos(ang) * (protrude + 0.16));
            const kz = spec.zCenter + Math.sin(ang) * (halfLenZ + 0.08);
            const yaw = -spec.sgn * ang * 0.82;
            const kb = makeMesh(`apex_kerb_${spec.tag}_${i + 1}`, kerbBlockGeo, i % 2 === 0 ? matKerbA : matKerbB);
            kb.position.set(kx, L.deckH + L.kerbH * 0.5 - 0.01, kz);
            kb.rotation.y = yaw;
            animGroup.add(kb);

            if (i === 1 || i === 3 || i === 5) {
                const ce = makeMesh(`apex_led_${spec.tag}_${i}`, catEyeGeo, matGlow, false);
                ce.position.set(kx - spec.sgn * 0.16, L.deckH + 0.012, kz);
                animGroup.add(ce);
            }
        }

        // Anti-cut sausage kerbs & flexible apex bollards on island crown
        for (let b = -1; b <= 1; b++) {
            const bx = edgeX - spec.sgn * (protrude * 0.68 - Math.abs(b) * 0.22);
            const bz = spec.zCenter + b * 0.56;
            const sg = makeMesh(`sausage_kerb_${spec.tag}_${b + 2}`, sausageGeo, matBollard);
            sg.position.set(bx, L.deckH + islandH + 0.025, bz);
            sg.rotation.y = -spec.sgn * b * 0.35;
            animGroup.add(sg);

            const bol = makeMesh(`apex_bollard_${spec.tag}_${b + 2}`, bollardGeo, b === 0 ? matBollard : matKerbB);
            bol.position.set(bx + spec.sgn * 0.16, L.deckH + islandH + 0.15, bz);
            animGroup.add(bol);
        }

        // Outer exit rumble kerbs opposite each apex island
        const oppSgn = -spec.sgn;
        const outerX = oppSgn * (L.asphaltW * 0.5 - 0.18);
        for (let k = 0; k < 5; k++) {
            const kz = spec.zCenter + (k - 2) * 0.50;
            const ek = makeMesh(`exit_kerb_${spec.tag}_${k + 1}`, exitKerbGeo, k % 2 === 0 ? matKerbA : matKerbB);
            ek.position.set(outerX, L.deckH + (L.kerbH * 0.75) * 0.5 - 0.01, kz);
            animGroup.add(ek);
        }
    }

    // Lean Low-Poly Tire-Barrier Stacks on Outer Impact Zones (radialSeg: 7, tubularSeg: 10)
    const tireGeo = new THREE.TorusGeometry(L.rTireMajor, L.rTireTube, 7, 10);
    tireGeo.rotateX(Math.PI * 0.5);
    const bumperStrapGeo = makeRoundedBox(0.05, 0.28, L.tireStacks * 0.54, 0.008, 1, 2.4);

    for (const spec of islandSpecs) {
        const oppSgn = -spec.sgn;
        const tx = oppSgn * (L.asphaltW * 0.5 + 0.34);
        const spanZ = (L.tireStacks - 1) * 0.54;
        for (let s = 0; s < L.tireStacks; s++) {
            const tz = spec.zCenter - spanZ * 0.5 + s * 0.54;
            for (let tier = 0; tier < 2; tier++) {
                const matT = (s + tier) % 2 === 0 ? matTireA : matTireB;
                const tire = makeMesh(`tire_barrier_${spec.tag}_${s + 1}_t${tier + 1}`, tireGeo, matT);
                tire.position.set(tx, L.vergeH + L.rTireTube - 0.015 + tier * (L.rTireTube * 1.92), tz);
                animGroup.add(tire);
            }
        }
        const strap = markNamedPart(makeMesh(`tire_wall_belt_${spec.tag}`, bumperStrapGeo, matTireB));
        strap.position.set(tx - oppSgn * (L.rTireMajor + L.rTireTube - 0.01), L.vergeH + 0.16, spec.zCenter);
        animGroup.add(strap);
    }

    // Trackside Chevron Braking Boards on Entry & Exit Outer Bends
    const signPostGeo = makeRoundedBox(0.07, 0.78, 0.07, 0.008, 1, 2.4);
    const signBoardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.86, 0.42, 0.06, 0.010, 1, 2.4));
    const chevronSpecs = [
        { tag: 'entry_l', x: 3.46, z: -3.15, yaw: -0.32, face: '-z' },
        { tag: 'exit_r', x: -3.46, z: 3.15, yaw: 0.32, face: '+z' }
    ];
    for (const cs of chevronSpecs) {
        const sp = makeMesh(`chevron_post_${cs.tag}`, signPostGeo, matMetal);
        sp.position.set(cs.x, L.vergeH + 0.36, cs.z);
        animGroup.add(sp);

        const sb = markNamedPart(makeMesh(`chevron_board_${cs.tag}`, signBoardGeo, matGantry));
        sb.position.set(cs.x, L.vergeH + 0.84, cs.z);
        sb.rotation.y = cs.yaw;
        animGroup.add(sb);

        mountSurfaceDecal(`chevron_decal_${cs.tag}`, sb, decalChevron, [0.80, 0.36], {
            face: cs.face, surfaceOffset: 0.0045
        });
    }

    // Optional Overhead Motorsport Timing Gantry & Night Floodlights (hasGantry)
    let gantryBeamMesh = null;
    if (L.hasGantry) {
        const colH = L.gantryH - L.vergeH + 0.08;
        const colGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, colH, 0.28, 0.018, 1, 2.5));
        const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.44, 0.16, 0.48, 0.016, 1, 2.5));

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const cx = sgn * (L.snap * 0.5 - 0.34);
            const plinth = makeMesh(`gantry_plinth_${tag}`, plinthGeo, matMetal);
            plinth.position.set(cx, L.vergeH + 0.06, 0);
            animGroup.add(plinth);

            const col = markNamedPart(makeMesh(`gantry_stanchion_${tag}`, colGeo, matGantry));
            col.position.set(cx, L.vergeH + colH * 0.5 - 0.04, 0);
            animGroup.add(col);

            makeStrutBetween(
                `gantry_gusset_${tag}`,
                [cx - sgn * 0.08, L.gantryH - 0.72, 0],
                [cx - sgn * 0.85, L.gantryH - 0.10, 0],
                0.045, matMetal, { embed: 0.03, parent: animGroup }
            );
        }

        const beamSpan = L.snap - 0.42;
        gantryBeamMesh = markNamedPart(makeMesh(
            'gantry_overhead_beam',
            bakeConvexEdgeHighlight(makeRoundedBox(beamSpan, 0.62, 0.32, 0.022, 1, 2.5)),
            matGantry
        ));
        gantryBeamMesh.position.set(0, L.gantryH, 0);
        animGroup.add(gantryBeamMesh);

        mountSurfaceDecal('gantry_banner_front', gantryBeamMesh, decalGantryBanner, [beamSpan * 0.78, 0.52], {
            face: '+z', surfaceOffset: 0.0045
        });
        mountSurfaceDecal('gantry_banner_back', gantryBeamMesh, decalGantryBanner, [beamSpan * 0.78, 0.52], {
            face: '-z', surfaceOffset: 0.0045
        });

        // Localized LED floodlight pods (front & back faces for 4-view night readability)
        const lampHousingGeo = makeRoundedBox(0.32, 0.14, 0.16, 0.016, 1, 2.5);
        const lampLensGeo = makeRoundedBox(0.26, 0.09, 0.03, 0.006, 1, 2.5);
        for (const lx of [-1.85, 1.85]) {
            for (const fz of [-1, 1]) {
                const housing = makeMesh(`gantry_lamp_${lx > 0 ? 'l' : 'r'}_${fz > 0 ? 'f' : 'b'}`, lampHousingGeo, matMetal);
                housing.position.set(lx, L.gantryH + 0.36, fz * 0.12);
                animGroup.add(housing);

                const lens = makeMesh(`gantry_lens_${lx > 0 ? 'l' : 'r'}_${fz > 0 ? 'f' : 'b'}`, lampLensGeo, matGlow, false);
                lens.position.set(lx, L.gantryH + 0.36, fz * 0.20);
                animGroup.add(lens);
            }
        }

        colGeo.dispose(); plinthGeo.dispose(); lampHousingGeo.dispose(); lampLensGeo.dispose();
    }

    postGeo.dispose(); railGeo.dispose(); drainGeo.dispose(); catEyeGeo.dispose(); lineEndGeo.dispose();
    kerbBlockGeo.dispose(); sausageGeo.dispose(); bollardGeo.dispose(); exitKerbGeo.dispose();
    tireGeo.dispose(); bumperStrapGeo.dispose(); signPostGeo.dispose(); signBoardGeo.dispose();

    // Modular Road/Track Sockets (8.0m boundary locked) & Colliders
    addSocket('entry_port', animGroup, [0, L.deckH, -L.snap * 0.5], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.deckH, L.snap * 0.5], [0, 0, 0], { accepts: ['road_port'] });

    addCollider({
        name: 'col_track_deck', type: 'box', parentNode: animGroup,
        center: [0, L.deckH * 0.5, 0], halfExtents: [L.snap * 0.5, L.deckH * 0.5, L.snap * 0.5], layer: 'terrain'
    });
    addCollider({
        name: 'col_barrier_l', type: 'box', parentNode: animGroup,
        center: [L.snap * 0.5 - 0.35, L.vergeH + 0.35, 0], halfExtents: [0.35, 0.35, L.snap * 0.5], layer: 'architecture'
    });
    addCollider({
        name: 'col_barrier_r', type: 'box', parentNode: animGroup,
        center: [-(L.snap * 0.5 - 0.35), L.vergeH + 0.35, 0], halfExtents: [0.35, 0.35, L.snap * 0.5], layer: 'architecture'
    });
    if (gantryBeamMesh) {
        addAutoCollider(gantryBeamMesh, { name: 'col_gantry_beam', type: 'box', parentNode: animGroup, layer: 'architecture' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}