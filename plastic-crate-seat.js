// Asset: plastic_crate_seat | Pack: interior | OpenPoly3D V1.0 Recipe
// Ergonomic milk-crate storage seat with hinged tufted cushion lid, lattice ribs, and clip-on caddy.
export const meta = {
    id: 'plastic_crate_seat',
    name: 'Plastic Crate Seat',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.42, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_stool', 'openable_storage', 'surface_placement'],
    sceneTags: ['seat', 'stool', 'crate', 'plastic', 'furniture', 'storage', 'interior', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'market_cobalt', options: ['market_cobalt', 'retro_coral', 'industrial_olive', 'milk_cream'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 0.44, min: 0.36, max: 0.54, step: 0.02 },
        hasSideCaddy: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Cobalt Market Seat', values: { colorway: 'market_cobalt', accentColor: '', widthSpan: 0.44, hasSideCaddy: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Milk Stool', values: { colorway: 'milk_cream', accentColor: '', widthSpan: 0.36, hasSideCaddy: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Wide Open Storage', values: { colorway: 'retro_coral', accentColor: '', widthSpan: 0.54, hasSideCaddy: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Night Camp Glow', values: { colorway: 'industrial_olive', accentColor: '#FF9E2C', widthSpan: 0.46, hasSideCaddy: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Clean Utility Crate', values: { colorway: 'retro_coral', accentColor: '#00E5FF', widthSpan: 0.50, hasSideCaddy: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['collapsible_milk_crate', 'street_cafe_folding_table', 'retro_plastic_stool', 'vintage_beverage_cooler'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['market_cobalt', 'retro_coral', 'industrial_olive', 'milk_cream'], 'market_cobalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 0.36, 0.54, 0.44);
    const hasSideCaddy = options.hasSideCaddy !== undefined ? Boolean(options.hasSideCaddy) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasSideCaddy, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        market_cobalt: { crate: '#2F6FD6', crateTrim: '#2153A8', cushion: '#E5B869', piping: '#FFF6E5', wood: '#B88954', caddy: '#3A414A', glow: '#FF9E2C' },
        retro_coral: { crate: '#D9534F', crateTrim: '#A83834', cushion: '#F2E6D0', piping: '#2F6FD6', wood: '#A87644', caddy: '#3E4652', glow: '#00E5FF' },
        industrial_olive: { crate: '#4D6B4A', crateTrim: '#354D33', cushion: '#C97B3D', piping: '#FFF6E5', wood: '#8A5D35', caddy: '#2E343D', glow: '#FF9E2C' },
        milk_cream: { crate: '#EAE1CE', crateTrim: '#C9BEA7', cushion: '#3B6E5C', piping: '#D4A24C', wood: '#9C6B3F', caddy: '#4A5260', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.market_cobalt;
    const glowHex = resolveHex(accentColor, pal.glow);
    const smooth = clamp(roleProfile.smoothness, 2.2, 2.55, 2.38);

    const L = strictLayout({
        S,
        crateW: widthSpan * S,
        crateD: 0.38 * S,
        footH: 0.024 * S,
        crateH: 0.356 * S,
        wallT: 0.024 * S,
        floorT: 0.026 * S,
        rimH: 0.032 * S,
        rimOut: 0.012 * S,
        crateTopY: (0.024 + 0.356) * S,
        deckThick: 0.022 * S,
        cushionH: 0.048 * S,
        seatY: (0.024 + 0.356 + 0.022 + 0.048) * S,
        floorTopY: (0.024 + 0.026) * S,
        hingeZ: -0.19 * S + 0.018 * S,
        caddyW: 0.095 * S,
        caddyH: 0.165 * S,
        caddyD: 0.21 * S
    });

    const matCrate = makeMat('mat_crate_hdpe', 'primary_surface', {
        color: pal.crate, roughness: 0.42, metalness: 0.04, clearcoat: 0.18, clearcoatRoughness: 0.38,
        weathering: roleProfile.weatheringPreset
    });
    const matCrateTrim = makeMat('mat_crate_trim', 'secondary_trim', {
        color: pal.crateTrim, roughness: 0.48, metalness: 0.04, clearcoat: 0.12
    });
    const matCushion = makeMat('mat_seat_cushion', 'cloth_accent', {
        color: pal.cushion, roughness: 0.84, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matPiping = makeMat('mat_seat_piping', 'secondary_trim', {
        color: pal.piping, roughness: 0.76, metalness: 0.02, microKind: 'leather'
    });
    const matWood = makeMat('mat_lid_plywood', 'wood_natural', {
        color: pal.wood, roughness: 0.70, metalness: 0.02
    });
    const matRubber = makeMat('mat_rubber_feet', 'secondary_trim', {
        color: '#2A2E35', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matMetal = makeMat('mat_steel_hardware', 'metal_hardware', {
        color: '#B8C4D0', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCaddy = makeMat('mat_caddy_shell', 'secondary_trim', {
        color: pal.caddy, roughness: 0.52, metalness: 0.08
    });
    const matPaper = makeMat('mat_zine_paper', 'cloth_accent', {
        color: '#FFF6E5', roughness: 0.82, metalness: 0.01
    });
    const matGlow = makeMat('mat_clip_led', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const labelDecalMat = makeCanvasDecal('decal_crate_label', (ctx, w, h) => {
        ctx.fillStyle = '#FFF6E5';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.crate;
        ctx.fillRect(10, 10, w - 20, 22);
        ctx.fillStyle = '#2A2E35';
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('MARKET CRATE', w * 0.5, 68, w - 28);
        ctx.font = 'bold 18px monospace';
        ctx.fillStyle = '#525964';
        ctx.fillText('SEAT NO. 04 · 20L', w * 0.5, 96, w - 28);
        for (let i = 0; i < 16; i++) {
            ctx.fillStyle = i % 2 === 0 ? '#2A2E35' : '#FFF6E5';
            ctx.fillRect(28 + i * 12, 106, (i % 3 === 0 ? 8 : 4), 14);
        }
    }, { width: 256, height: 128, roughness: 0.58, metalness: 0.02 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.market_cobalt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_crate_hdpe) matByName.mat_crate_hdpe.color.set(p.crate);
        if (matByName.mat_crate_trim) matByName.mat_crate_trim.color.set(p.crateTrim);
        if (matByName.mat_seat_cushion) matByName.mat_seat_cushion.color.set(p.cushion);
        if (matByName.mat_seat_piping) matByName.mat_seat_piping.color.set(p.piping);
        if (matByName.mat_lid_plywood) matByName.mat_lid_plywood.color.set(p.wood);
        if (matByName.mat_caddy_shell) matByName.mat_caddy_shell.color.set(p.caddy);
        if (matByName.mat_clip_led) {
            matByName.mat_clip_led.color.set(g);
            setDayEmissive(matByName.mat_clip_led, g, 0.18);
            setNightEmissive(matByName.mat_clip_led, g, 1.45);
        }
    });

    // Primary hollow crate shell (+Y cavity)
    const crateBody = markNamedPart(makeMesh(
        'crate_body_shell',
        makeRecessedPanel(L.crateW, L.crateH, L.crateD, L.wallT, L.crateH - L.floorT, 0.010 * S, { upAxis: '+y' }),
        matCrate
    ));
    crateBody.position.set(0, L.footH + L.crateH * 0.5, 0);
    animGroup.add(crateBody);

    // Interior slatted floor liner
    const innerFloorMat = makeMesh(
        'crate_inner_liner',
        makeRoundedBox(L.crateW - L.wallT * 2.3, 0.008 * S, L.crateD - L.wallT * 2.3, 0.003 * S, 1, 2.5),
        matRubber
    );
    innerFloorMat.position.set(0, L.floorTopY + 0.004 * S, 0);
    animGroup.add(innerFloorMat);

    // 4 rubber anti-slip feet + bottom base pads
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const fx = sx * (L.crateW * 0.5 - 0.048 * S);
            const fz = sz * (L.crateD * 0.5 - 0.048 * S);
            const foot = markNamedPart(makeMesh(
                `crate_foot_${tag}`,
                makeLatheProfile([[0, 0], [0.026 * S, 0], [0.028 * S, 0.008 * S], [0.023 * S, L.footH + 0.010 * S], [0, L.footH + 0.010 * S]], 12),
                matRubber
            ));
            foot.position.set(fx, 0, fz);
            animGroup.add(foot);
        }
    }

    // Perimeter top & bottom molded collars (4 non-overlapping bars per level so +Y cavity stays open)
    const rimBarT = L.wallT + L.rimOut;
    for (const [levelTag, ry] of [['top', L.crateTopY - L.rimH * 0.5], ['bot', L.footH + L.rimH * 0.5]]) {
        for (const sz of [-1, 1]) {
            const fbBar = makeMesh(
                `crate_rim_${levelTag}_${sz > 0 ? 'f' : 'b'}`,
                bakeConvexEdgeHighlight(makeRoundedBox(L.crateW + L.rimOut * 2, L.rimH, rimBarT, 0.009 * S, 2, smooth)),
                matCrateTrim
            );
            fbBar.position.set(0, ry, sz * (L.crateD * 0.5 + L.rimOut - rimBarT * 0.5));
            animGroup.add(fbBar);
        }
        for (const sx of [-1, 1]) {
            const sideSpan = L.crateD - L.wallT * 2 - 0.004 * S;
            const lrBar = makeMesh(
                `crate_rim_${levelTag}_${sx > 0 ? 'l' : 'r'}`,
                bakeConvexEdgeHighlight(makeRoundedBox(rimBarT, L.rimH, sideSpan, 0.008 * S, 2, smooth)),
                matCrateTrim
            );
            lrBar.position.set(sx * (L.crateW * 0.5 + L.rimOut - rimBarT * 0.5), ry, 0);
            animGroup.add(lrBar);
        }
    }

    // 4 vertical corner reinforcement pillars
    const pillarH = L.crateH - L.rimH * 1.9;
    const pillarY = L.footH + L.crateH * 0.5;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const corner = makeMesh(
                `crate_corner_${tag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, pillarH, 0.034 * S, 0.010 * S, 2, smooth)),
                matCrateTrim
            );
            corner.position.set(sx * (L.crateW * 0.5 - 0.006 * S), pillarY, sz * (L.crateD * 0.5 - 0.006 * S));
            animGroup.add(corner);
        }
    }

    // Molded lattice ribs on front (+Z) and back (-Z): vertical ribs protrude 0.009*S, horizontal belt 0.016*S (zero coplanar overlap)
    const vRibH = L.crateH - L.rimH * 1.95;
    const ribFracs = [-0.28, 0, 0.28];
    for (const sz of [-1, 1]) {
        const fTag = sz > 0 ? 'f' : 'b';
        for (const [idx, frac] of ribFracs.entries()) {
            const vRib = makeMesh(
                `crate_vrib_${fTag}_${idx + 1}`,
                makeRoundedBox(0.018 * S, vRibH, 0.016 * S, 0.005 * S, 1, 2.5),
                matCrate
            );
            vRib.position.set(frac * L.crateW, pillarY, sz * (L.crateD * 0.5 + 0.001 * S));
            animGroup.add(vRib);
        }
        const hBelt = makeMesh(
            `crate_hbelt_${fTag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.crateW - 0.036 * S, 0.022 * S, 0.022 * S, 0.006 * S, 1, 2.5)),
            matCrateTrim
        );
        hBelt.position.set(0, pillarY - 0.045 * S, sz * (L.crateD * 0.5 + 0.005 * S));
        animGroup.add(hBelt);
    }

    // Left & right side carry handles (recessed dark hand-hold + chunky grip bar + vertical ribs)
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const gripRecess = markNamedPart(makeMesh(
            `crate_handle_recess_${tag}`,
            makeRoundedBox(0.016 * S, 0.046 * S, 0.135 * S, 0.012 * S, 2, 2.4),
            matRubber
        ));
        gripRecess.position.set(sx * (L.crateW * 0.5 + 0.001 * S), L.crateTopY - L.rimH - 0.044 * S, 0);
        const gripLip = makeMesh(
            `crate_handle_lip_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.018 * S, 0.155 * S, 0.007 * S, 2, smooth)),
            matCrateTrim
        );
        gripLip.position.set(sx * (L.crateW * 0.5 + 0.006 * S), L.crateTopY - L.rimH - 0.014 * S, 0);
        const sideBelt = makeMesh(
            `crate_hbelt_${tag}`,
            makeRoundedBox(0.020 * S, 0.022 * S, L.crateD - 0.036 * S, 0.006 * S, 1, 2.5),
            matCrateTrim
        );
        sideBelt.position.set(sx * (L.crateW * 0.5 + 0.004 * S), pillarY - 0.045 * S, 0);
        animGroup.add(gripRecess, gripLip, sideBelt);
    }

    // Front raised label plate + crisp canvas decal
    const labelPlate = markNamedPart(makeMesh(
        'crate_label_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(0.185 * S, 0.092 * S, 0.014 * S, 0.005 * S, 2, 2.5)),
        matCrateTrim
    ));
    labelPlate.position.set(0, pillarY + 0.052 * S, L.crateD * 0.5 + 0.011 * S);
    animGroup.add(labelPlate);
    mountSurfaceDecal('crate_front_label', labelPlate, labelDecalMat, [0.165 * S, 0.078 * S], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // Rear stacking latch badge for back_34 polish
    const rearBadge = makeMesh(
        'crate_rear_latch_badge',
        bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.068 * S, 0.014 * S, 0.005 * S, 2, 2.5)),
        matCrateTrim
    );
    rearBadge.position.set(0, pillarY + 0.052 * S, -L.crateD * 0.5 - 0.009 * S);
    animGroup.add(rearBadge);

    // Localized front-left corner night LED safety clip (<= 10% accent rule)
    const ledHousing = makeMesh(
        'crate_night_clip_housing',
        makeRoundedBox(0.036 * S, 0.022 * S, 0.022 * S, 0.006 * S, 1, 2.5),
        matMetal
    );
    ledHousing.position.set(L.crateW * 0.5 - 0.055 * S, L.crateTopY - L.rimH * 0.5, L.crateD * 0.5 + L.rimOut + 0.008 * S);
    const ledLens = makeMesh(
        'crate_night_clip_lens',
        makeRoundedBox(0.024 * S, 0.010 * S, 0.010 * S, 0.004 * S, 1, 2.4),
        matGlow,
        false
    );
    ledLens.position.set(L.crateW * 0.5 - 0.055 * S, L.crateTopY - L.rimH * 0.5, L.crateD * 0.5 + L.rimOut + 0.018 * S);
    animGroup.add(ledHousing, ledLens);

    // Rear steel hinge mounts on crate body
    const hingeXs = [-L.crateW * 0.28, L.crateW * 0.28];
    for (const [idx, hx] of hingeXs.entries()) {
        const leaf = makeMesh(
            `crate_hinge_base_${idx + 1}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.032 * S, 0.012 * S, 0.003 * S, 1, 2.5)),
            matMetal
        );
        leaf.position.set(hx, L.crateTopY - 0.018 * S, -L.crateD * 0.5 - L.rimOut - 0.004 * S);
        const barrel = makeMesh(
            `crate_hinge_barrel_${idx + 1}`,
            makeLatheProfile([[0, -0.020 * S], [0.008 * S, -0.020 * S], [0.008 * S, 0.020 * S], [0, 0.020 * S]], 10),
            matMetal
        );
        barrel.rotation.z = Math.PI * 0.5;
        barrel.position.set(hx, L.crateTopY, -L.crateD * 0.5 - L.rimOut - 0.004 * S);
        animGroup.add(leaf, barrel);
    }

    // Hinged padded seat lid (zeroed pivot at rear top rim; openAmount sunk into lid_open_offset)
    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.crateTopY, L.hingeZ], {
        role: 'lid_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-95, 0] }, defaultOpenRatio: openAmount
    }));
    const lidOff = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * (88 * Math.PI / 180), 0, 0] });
    const lidCenterZ = -L.hingeZ;

    // Lid wooden deck + underside nesting lip
    const lidDeck = markNamedPart(makeMesh(
        'seat_lid_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.crateW + L.rimOut * 1.8, L.deckThick, L.crateD + L.rimOut * 1.8, 0.008 * S, 2, smooth)),
        matWood
    ));
    lidDeck.position.set(0, L.deckThick * 0.5, lidCenterZ);

    const lidNestLip = makeMesh(
        'seat_lid_nest_lip',
        makeRoundedBox(L.crateW - L.wallT * 2.5, 0.018 * S, L.crateD - L.wallT * 2.5, 0.005 * S, 1, 2.5),
        matWood
    );
    lidNestLip.position.set(0, -0.006 * S, lidCenterZ);

    // Plump vinyl/fabric seat cushion
    const cushW = L.crateW + L.rimOut * 0.8;
    const cushD = L.crateD + L.rimOut * 0.8;
    const cushionMesh = markNamedPart(makeMesh(
        'seat_cushion_main',
        makeRoundedBox(cushW, L.cushionH, cushD, 0.024 * S, 3, 2.2),
        matCushion
    ));
    cushionMesh.position.set(0, L.deckThick + L.cushionH * 0.5 - 0.003 * S, lidCenterZ);

    // Closed piping cord wrapping cushion perimeter
    const pipeRx = cushW * 0.5 - 0.010 * S;
    const pipeRz = cushD * 0.5 - 0.010 * S;
    const pipeY = L.deckThick + 0.009 * S;
    const pipePts = [];
    for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        const ca = Math.cos(a), sa = Math.sin(a);
        const px = Math.sign(ca) * Math.pow(Math.abs(ca), 0.35) * pipeRx;
        const pz = lidCenterZ + Math.sign(sa) * Math.pow(Math.abs(sa), 0.35) * pipeRz;
        pipePts.push([px, pipeY, pz]);
    }
    const pipingMesh = makeMesh(
        'seat_cushion_piping',
        makeTaperedTube(pipePts, 0.007 * S, 28, 8, { closed: true }),
        matPiping
    );

    // 4 tufted upholstery buttons
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const btn = makeMesh(
                `seat_tuft_btn_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                makeLatheProfile([[0, 0], [0.013 * S, 0], [0.014 * S, 0.005 * S], [0.008 * S, 0.009 * S], [0, 0.010 * S]], 10),
                matPiping
            );
            btn.position.set(sx * cushW * 0.24, L.deckThick + L.cushionH - 0.007 * S, lidCenterZ + sz * cushD * 0.22);
            lidOff.add(btn);
        }
    }

    // Front leather pull tab + metal rivet on lid
    const pullTab = makeMesh(
        'seat_lid_pull_tab',
        makeRoundedBox(0.058 * S, 0.010 * S, 0.044 * S, 0.004 * S, 1, 2.4),
        matPiping
    );
    pullTab.position.set(0, L.deckThick * 0.55, lidCenterZ + L.crateD * 0.5 + L.rimOut + 0.018 * S);
    pullTab.rotation.x = 0.28;
    const pullRivet = makeMesh(
        'seat_lid_pull_rivet',
        makeLatheProfile([[0, 0], [0.007 * S, 0], [0.007 * S, 0.005 * S], [0, 0.006 * S]], 8),
        matMetal
    );
    pullRivet.position.set(0, L.deckThick * 0.55 + 0.003 * S, lidCenterZ + L.crateD * 0.5 + L.rimOut + 0.014 * S);

    // Upper hinge straps attached to lid deck
    for (const [idx, hx] of hingeXs.entries()) {
        const lidLeaf = makeMesh(
            `seat_hinge_lid_strap_${idx + 1}`,
            makeRoundedBox(0.036 * S, 0.014 * S, 0.034 * S, 0.003 * S, 1, 2.5),
            matMetal
        );
        lidLeaf.position.set(hx, 0.008 * S, -0.006 * S);
        lidOff.add(lidLeaf);
    }

    lidOff.add(lidDeck, lidNestLip, cushionMesh, pipingMesh, pullTab, pullRivet);

    // Optional asymmetric side clip-on caddy + rolled magazine + interior divider (structure knob)
    if (hasSideCaddy) {
        const cx = -L.crateW * 0.5 - L.rimOut - L.caddyW * 0.5 + 0.006 * S;
        const cy = L.crateTopY - L.rimH - L.caddyH * 0.5 - 0.012 * S;
        const caddyBox = markNamedPart(makeMesh(
            'crate_side_caddy',
            makeRecessedPanel(L.caddyW, L.caddyH, L.caddyD, 0.012 * S, L.caddyH * 0.78, 0.006 * S, { upAxis: '+y' }),
            matCaddy
        ));
        caddyBox.position.set(cx, cy, 0.01 * S);

        for (const sz of [-1, 1]) {
            const hook = makeMesh(
                `crate_caddy_hook_${sz > 0 ? 'f' : 'b'}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.040 * S, 0.022 * S, 0.005 * S, 1, 2.5)),
                matMetal
            );
            hook.position.set(-L.crateW * 0.5 - L.rimOut + 0.002 * S, L.crateTopY - L.rimH * 0.55, 0.01 * S + sz * 0.068 * S);
            animGroup.add(hook);
        }

        const zineRoll = makeMesh(
            'crate_caddy_magazine',
            makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, 0.19 * S], [0.017 * S, 0.19 * S], [0.017 * S, 0.01 * S], [0, 0.01 * S]], 12),
            matPaper
        );
        zineRoll.position.set(cx, cy - L.caddyH * 0.24, 0.045 * S);
        zineRoll.rotation.set(0.08, 0, 0.10);

        const bottle = makeMesh(
            'crate_caddy_tumbler',
            makeLatheProfile([[0, 0], [0.026 * S, 0], [0.028 * S, 0.145 * S], [0.022 * S, 0.165 * S], [0, 0.165 * S]], 12),
            matMetal
        );
        bottle.position.set(cx, cy - L.caddyH * 0.28, -0.042 * S);

        const innerDivider = makeMesh(
            'crate_inner_divider',
            makeRoundedBox(0.014 * S, L.crateH * 0.42, L.crateD - L.wallT * 2.4, 0.004 * S, 1, 2.5),
            matCrateTrim
        );
        innerDivider.position.set(-L.crateW * 0.14, L.floorTopY + L.crateH * 0.21, 0);

        animGroup.add(caddyBox, zineRoll, bottle, innerDivider);
    }

    addSocket('seat_point', animGroup, [0, L.seatY, 0], [0, 0, 0], { accepts: ['character_rider', 'prop_small', 'pickup'] });
    addSocket('top_stack', lidOff, [0, L.deckThick + L.cushionH - 0.003 * S, lidCenterZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', animGroup, [0, L.floorTopY + 0.012 * S, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider(crateBody, { name: 'col_crate_body', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(cushionMesh, { name: 'col_crate_lid', type: 'box', parentNode: lidOff, layer: 'prop' });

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