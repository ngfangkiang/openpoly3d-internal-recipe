// Asset: subway_curved_tunnel | Pack: railway_metro_pack | OpenPoly3D V1.0 Recipe
// Modular 6.0m 90-degree curved concrete subway tunnel with ballast, sleepers, steel I-rails, third rail, and catwalk.

export const meta = {
    id: 'subway_curved_tunnel',
    name: 'Subway Curved Tunnel',
    pack: 'railway_metro_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_rail_6m', 'curved_tunnel_90deg', 'tiling_surface'],
    sceneTags: ['subway', 'metro', 'tunnel', 'curved', 'railway', 'track', 'underground', 'modular'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'metro_concrete', options: ['metro_concrete', 'heritage_brick', 'cyber_transit'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        archHeight: { type: 'number', group: 'proportion', default: 3.1, min: 2.6, max: 3.6, step: 0.1 },
        sleeperCount: { type: 'number', group: 'structure', default: 10, min: 7, max: 14, step: 1 },
        ribCount: { type: 'number', group: 'structure', default: 5, min: 3, max: 7, step: 1 },
        hasSideCatwalk: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Metro Concrete Curve',
            values: { colorway: 'metro_concrete', accentColor: '', archHeight: 3.1, sleeperCount: 10, ribCount: 5, hasSideCatwalk: true, nightMode: false }
        },
        compact_min: {
            label: 'Low-Bore Bare Track',
            values: { colorway: 'metro_concrete', accentColor: '', archHeight: 2.6, sleeperCount: 7, ribCount: 3, hasSideCatwalk: false, nightMode: false }
        },
        grand_max: {
            label: 'Grand Heritage Vault',
            values: { colorway: 'heritage_brick', accentColor: '', archHeight: 3.6, sleeperCount: 14, ribCount: 7, hasSideCatwalk: true, nightMode: false }
        },
        night_or_state: {
            label: 'Cyber Night Express',
            values: { colorway: 'cyber_transit', accentColor: '#00E5FF', archHeight: 3.2, sleeperCount: 11, ribCount: 6, hasSideCatwalk: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Classic Brick Bore',
            values: { colorway: 'heritage_brick', accentColor: '#FF9E2C', archHeight: 2.9, sleeperCount: 9, ribCount: 4, hasSideCatwalk: false, nightMode: false }
        }
    },
    relatedAssets: ['subway_straight_tunnel', 'subway_station_platform', 'metro_train_car', 'subway_junction_switch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLoftSurface, makeTaperedTube,
        makeStrutBetween, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['metro_concrete', 'heritage_brick', 'cyber_transit'], 'metro_concrete');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const archHeight = clamp(options.archHeight, 2.6, 3.6, 3.1);
    const sleeperCount = clampInt(options.sleeperCount, 7, 14, 10);
    const ribCount = clampInt(options.ribCount, 3, 7, 5);
    const hasSideCatwalk = options.hasSideCatwalk !== undefined ? Boolean(options.hasSideCatwalk) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, archHeight, sleeperCount, ribCount, hasSideCatwalk, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        metro_concrete: {
            concrete: '#767D87', rib: '#929AA6', ballast: '#3C4047', sleeper: '#6B4C32',
            steel: '#B8C4D0', iron: '#3A414A', safety: '#E6A82E', glow: '#FFE2A8', signal: '#2EE676'
        },
        heritage_brick: {
            concrete: '#825648', rib: '#6A655E', ballast: '#423E3B', sleeper: '#5C3B22',
            steel: '#B0BAC4', iron: '#34383E', safety: '#D9822B', glow: '#FFB85C', signal: '#38D978'
        },
        cyber_transit: {
            concrete: '#2D3440', rib: '#434E5E', ballast: '#1F242D', sleeper: '#363E4A',
            steel: '#9FB2C8', iron: '#232A34', safety: '#00C8E6', glow: '#00E5FF', signal: '#00FF9C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.metro_concrete;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        snap: 6.0,
        cx: 3.0,
        cz: -3.0,
        rCenter: 3.0,
        baseH: 0.16,
        ballastH: 0.16,
        sleeperW: 2.02,
        sleeperH: 0.10,
        sleeperD: 0.22,
        gaugeHalf: 0.72,
        railH: 0.14,
        railBaseY: 0.16 + 0.14 + 0.08,
        railTopY: 0.16 + 0.14 + 0.08 + 0.14,
        innerHalfW: 1.72,
        wallThick: 0.32,
        outerHalfW: 2.04,
        archH: archHeight,
        ribProtrude: 0.10,
        rRailIn: 3.0 - 0.72,
        rRailOut: 3.0 + 0.72,
        rThird: 3.0 - 0.72 - 0.34,
        rCatwalk: 3.0 + 1.72 - 0.32,
        catwalkY: 0.16 + 0.44
    });

    const matConcrete = makeMat('mat_tunnel_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matRib = makeMat('mat_tunnel_rib', 'secondary_trim', {
        color: pal.rib, roughness: 0.80, metalness: 0.04,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matBallast = makeMat('mat_ballast_bed', 'stone_mineral', {
        color: pal.ballast, roughness: 0.92, metalness: 0.02,
        microTexture: true, microKind: 'stone'
    });
    const matSleeper = makeMat('mat_sleeper_tie', 'wood_natural', {
        color: pal.sleeper, roughness: 0.76, metalness: 0.03,
        microTexture: true, microKind: 'wood'
    });
    const matSteel = makeMat('mat_rail_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_conduit_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84
    });
    const matSafety = makeMat('mat_safety_accent', 'primary_surface', {
        color: pal.safety, roughness: 0.48, metalness: 0.04
    });
    const matGlow = makeMat('mat_tunnel_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matSignal = makeMat('mat_signal_green', 'emissive_core', {
        color: pal.signal, roughness: 0.12, metalness: 0.08,
        emissive: pal.signal, emissiveIntensity: nightMode ? 1.40 : 0.35,
        dayEmissive: pal.signal, dayEmissiveIntensity: 0.35,
        nightEmissive: pal.signal, nightEmissiveIntensity: 1.40
    });

    const matSignDecal = makeCanvasDecal('mat_tunnel_sign_decal', (ctx, w, h) => {
        ctx.fillStyle = '#1E242C';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#E6A82E';
        ctx.fillRect(0, 0, w, 26);
        ctx.fillRect(0, h - 26, w, 26);
        ctx.fillStyle = '#1E242C';
        for (let sx = -40; sx < w + 40; sx += 44) {
            ctx.beginPath();
            ctx.moveTo(sx, 0); ctx.lineTo(sx + 20, 0); ctx.lineTo(sx + 6, 26); ctx.lineTo(sx - 14, 26);
            ctx.closePath(); ctx.fill();
            ctx.beginPath();
            ctx.moveTo(sx, h - 26); ctx.lineTo(sx + 20, h - 26); ctx.lineTo(sx + 6, h); ctx.lineTo(sx - 14, h);
            ctx.closePath(); ctx.fill();
        }
        ctx.fillStyle = '#F4F7FA';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('METRO M4 · CURVE', w * 0.5, h * 0.44, w - 48);
        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('MAX 40 KM/H  //  HIGH VOLTAGE', w * 0.5, h * 0.72, w - 48);
    }, { width: 512, height: 256, transparent: false, roughness: 0.42, metalness: 0.08, polygonOffset: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.metro_concrete;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tunnel_concrete) matByName.mat_tunnel_concrete.color.set(p.concrete);
        if (matByName.mat_tunnel_rib) matByName.mat_tunnel_rib.color.set(p.rib);
        if (matByName.mat_ballast_bed) matByName.mat_ballast_bed.color.set(p.ballast);
        if (matByName.mat_sleeper_tie) matByName.mat_sleeper_tie.color.set(p.sleeper);
        if (matByName.mat_rail_steel) matByName.mat_rail_steel.color.set(p.steel);
        if (matByName.mat_conduit_iron) matByName.mat_conduit_iron.color.set(p.iron);
        if (matByName.mat_safety_accent) matByName.mat_safety_accent.color.set(p.safety);
        if (matByName.mat_tunnel_glow) {
            matByName.mat_tunnel_glow.color.set(g);
            setDayEmissive(matByName.mat_tunnel_glow, g, 0.28);
            setNightEmissive(matByName.mat_tunnel_glow, g, 1.55);
        }
        if (matByName.mat_signal_green) {
            matByName.mat_signal_green.color.set(p.signal);
            setDayEmissive(matByName.mat_signal_green, p.signal, 0.35);
            setNightEmissive(matByName.mat_signal_green, p.signal, 1.40);
        }
    });

    const arcPos = (r, t, y) => {
        const th = Math.PI - t * (Math.PI * 0.5);
        return [L.cx + r * Math.cos(th), y, L.cz + r * Math.sin(th)];
    };
    const arcYaw = (t) => t * (Math.PI * 0.5);
    const buildArcPath = (r, y, steps, t0 = 0, t1 = 1) => {
        const pts = [];
        for (let i = 0; i <= steps; i++) {
            const t = t0 + (t1 - t0) * (i / steps);
            pts.push(arcPos(r, t, y));
        }
        return pts;
    };

    const makeArchRingProfile = (inHalfW, outHalfW, inCrownY, outCrownY, springY, yBot) => {
        const pts = [];
        const arcSegs = 8;
        pts.push([yBot, -outHalfW]);
        pts.push([springY, -outHalfW]);
        for (let i = 1; i < arcSegs; i++) {
            const a = (i / arcSegs) * Math.PI;
            pts.push([springY + Math.sin(a) * (outCrownY - springY), -Math.cos(a) * outHalfW]);
        }
        pts.push([springY, outHalfW]);
        pts.push([yBot, outHalfW]);
        pts.push([yBot, inHalfW]);
        pts.push([springY, inHalfW]);
        for (let i = arcSegs - 1; i >= 1; i--) {
            const a = (i / arcSegs) * Math.PI;
            pts.push([springY + Math.sin(a) * (inCrownY - springY), -Math.cos(a) * inHalfW]);
        }
        pts.push([springY, -inHalfW]);
        pts.push([yBot, -inHalfW]);
        return pts;
    };

    // 1. Modular 6.0m x 6.0m underground invert foundation slab
    const baseSlab = markNamedPart(makeMesh(
        'tunnel_base_slab',
        makeRoundedBox(L.snap, L.baseH, L.snap, 0.014, { segments: 1, smoothness: 2.6, flatAxes: ['x', 'z'] }),
        matConcrete
    ));
    baseSlab.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(baseSlab);

    // 2. Curved gravel ballast bed
    const ballastPath = buildArcPath(L.rCenter, L.baseH - 0.02, 16, 0, 1);
    const ballastProf = [
        [0, -1.46], [L.ballastH, -1.14], [L.ballastH, 1.14], [0, 1.46]
    ];
    const ballastGeo = makeLoftSurface(
        ballastPath,
        [{ t: 0, profile: ballastProf }, { t: 1, profile: ballastProf }],
        { tubularSeg: 16, normalHint: [0, 1, 0], smoothCapNormals: false }
    );
    const ballastMesh = markNamedPart(makeMesh('tunnel_ballast_bed', ballastGeo, matBallast));
    animGroup.add(ballastMesh);

    // 3. Curved sleepers and bolted steel tie-plates
    const sleeperGeo = makeRoundedBox(L.sleeperW, L.sleeperH, L.sleeperD, 0.012, 1, 2.6);
    const tiePlateGeo = makeRoundedBox(0.22, 0.024, 0.18, 0.004, 1, 2.6);
    const sleeperY = L.baseH + L.ballastH - 0.02 + L.sleeperH * 0.30;
    for (let i = 0; i < sleeperCount; i++) {
        const t = 0.035 + (i / (sleeperCount - 1)) * 0.93;
        const [sx, sy, sz] = arcPos(L.rCenter, t, sleeperY);
        const yaw = arcYaw(t);
        const tie = makeMesh(`rail_sleeper_${i + 1}`, sleeperGeo, matSleeper);
        tie.position.set(sx, sy, sz);
        tie.rotation.y = yaw;
        animGroup.add(tie);

        for (const sgn of [-1, 1]) {
            const [px, py, pz] = arcPos(L.rCenter + sgn * L.gaugeHalf, t, sleeperY + L.sleeperH * 0.5 + 0.006);
            const plate = makeMesh(`tie_plate_${i + 1}_${sgn > 0 ? 'out' : 'in'}`, tiePlateGeo, matIron);
            plate.position.set(px, py, pz);
            plate.rotation.y = yaw;
            animGroup.add(plate);
        }
    }
    sleeperGeo.dispose();
    tiePlateGeo.dispose();

    // 4. Twin curved steel I-beam rails
    const railProf = [
        [0, -0.062], [0.024, -0.062], [0.034, -0.022], [0.100, -0.022],
        [0.108, -0.044], [L.railH, -0.040], [L.railH, 0.040], [0.108, 0.044],
        [0.100, 0.022], [0.034, 0.022], [0.024, 0.062], [0, 0.062]
    ];
    for (const [tag, rRail] of [['inner', L.rRailIn], ['outer', L.rRailOut]]) {
        const rPath = buildArcPath(rRail, L.railBaseY, 18, 0, 1);
        const rGeo = makeLoftSurface(
            rPath,
            [{ t: 0, profile: railProf }, { t: 1, profile: railProf }],
            { tubularSeg: 18, normalHint: [0, 1, 0], smoothCapNormals: false }
        );
        const railMesh = markNamedPart(makeMesh(`subway_rail_${tag}`, rGeo, matSteel));
        animGroup.add(railMesh);
    }

    // 5. Electrified third rail & high-vis safety shroud along inner curve
    const thirdRailPath = buildArcPath(L.rThird, L.railBaseY + 0.05, 16, 0.01, 0.99);
    const thirdRailGeo = makeTaperedTube(thirdRailPath, 0.042, 16, 6, { profile: 'rect', normalHint: [0, 1, 0] });
    const thirdRailMesh = markNamedPart(makeMesh('third_rail_conductor', thirdRailGeo, matSteel));
    animGroup.add(thirdRailMesh);

    const coverPath = buildArcPath(L.rThird, L.railBaseY + 0.145, 16, 0.01, 0.99);
    const coverGeo = makeTaperedTube(coverPath, 0.055, 16, 6, { profile: 'strap', aspect: 0.35, normalHint: [0, 1, 0] });
    const coverMesh = markNamedPart(makeMesh('third_rail_safety_cover', coverGeo, matSafety));
    animGroup.add(coverMesh);

    const insGeo = makeRoundedBox(0.14, 0.12, 0.10, 0.008, 1, 2.6);
    for (let i = 0; i < 6; i++) {
        const t = 0.08 + (i / 5) * 0.84;
        const [ix, iy, iz] = arcPos(L.rThird, t, L.railBaseY + 0.01);
        const ins = makeMesh(`third_rail_bracket_${i + 1}`, insGeo, matIron);
        ins.position.set(ix, iy, iz);
        ins.rotation.y = arcYaw(t);
        animGroup.add(ins);
    }
    insGeo.dispose();

    // 6. Main curved double-walled concrete horseshoe tunnel vault
    const springY = L.baseH + L.archH * 0.38;
    const vaultProf = makeArchRingProfile(
        L.innerHalfW, L.outerHalfW,
        L.baseH + L.archH, L.baseH + L.archH + L.wallThick,
        springY, L.baseH - 0.02
    );
    const vaultPath = buildArcPath(L.rCenter, 0, 18, 0.003, 0.997);
    const vaultGeo = makeLoftSurface(
        vaultPath,
        [{ t: 0, profile: vaultProf }, { t: 1, profile: vaultProf }],
        { tubularSeg: 18, normalHint: [0, 1, 0], smoothCapNormals: false }
    );
    const tunnelVault = markNamedPart(makeMesh('tunnel_vault_shell', vaultGeo, matConcrete));
    animGroup.add(tunnelVault);

    // 7. Structural segmental concrete ribs & ceiling luminaire bars
    const ribProf = makeArchRingProfile(
        L.innerHalfW - 0.04, L.outerHalfW + L.ribProtrude,
        L.baseH + L.archH - 0.04, L.baseH + L.archH + L.wallThick + L.ribProtrude,
        springY, L.baseH - 0.02
    );
    const lampHousingGeo = makeRoundedBox(0.24, 0.07, 0.44, 0.012, 1, 2.6);
    const lampLensGeo = makeRoundedBox(0.16, 0.036, 0.36, 0.006, 1, 2.6);
    for (let i = 0; i < ribCount; i++) {
        const tMid = ribCount === 1 ? 0.5 : 0.022 + (i / (ribCount - 1)) * 0.956;
        const tA = Math.max(0.002, tMid - 0.018);
        const tB = Math.min(0.998, tMid + 0.018);
        const ribPath = buildArcPath(L.rCenter, 0, 3, tA, tB);
        const ribGeo = bakeConvexEdgeHighlight(makeLoftSurface(
            ribPath,
            [{ t: 0, profile: ribProf }, { t: 1, profile: ribProf }],
            { tubularSeg: 3, normalHint: [0, 1, 0], smoothCapNormals: false }
        ));
        const ribMesh = markNamedPart(makeMesh(`tunnel_arch_rib_${i + 1}`, ribGeo, matRib));
        animGroup.add(ribMesh);

        const [lx, ly, lz] = arcPos(L.rCenter, tMid, L.baseH + L.archH - 0.07);
        const yaw = arcYaw(tMid);
        const housing = makeMesh(`ceiling_lamp_housing_${i + 1}`, lampHousingGeo, matIron);
        housing.position.set(lx, ly, lz);
        housing.rotation.y = yaw;
        animGroup.add(housing);

        const lens = makeMesh(`ceiling_lamp_lens_${i + 1}`, lampLensGeo, matGlow, false);
        lens.position.set(lx, ly - 0.032, lz);
        lens.rotation.y = yaw;
        animGroup.add(lens);
    }
    lampHousingGeo.dispose();
    lampLensGeo.dispose();

    // 8. Portal lintel fascia plates + 512px transit signage decals
    const lintelY = L.baseH + L.archH + L.wallThick * 0.42;
    const entryLintel = markNamedPart(makeMesh(
        'portal_lintel_entry',
        bakeConvexEdgeHighlight(makeRoundedBox(1.90, 0.52, 0.24, 0.020, 1, 2.6)),
        matRib
    ));
    entryLintel.position.set(0, lintelY, -L.snap * 0.5 + 0.14);
    animGroup.add(entryLintel);
    mountSurfaceDecal('portal_sign_entry', entryLintel, matSignDecal, [1.62, 0.40], {
        face: '-z', surfaceOffset: 0.005, conformToSurface: false
    });

    const exitLintel = markNamedPart(makeMesh(
        'portal_lintel_exit',
        bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.52, 1.90, 0.020, 1, 2.6)),
        matRib
    ));
    exitLintel.position.set(L.snap * 0.5 - 0.14, lintelY, 0);
    animGroup.add(exitLintel);
    mountSurfaceDecal('portal_sign_exit', exitLintel, matSignDecal, [1.62, 0.40], {
        face: '+x', surfaceOffset: 0.005, conformToSurface: false
    });

    // 9. Overhead cable conduits along outer curved tunnel wall
    for (let c = 0; c < 2; c++) {
        const cPath = buildArcPath(L.rCenter + L.innerHalfW - 0.07, L.baseH + 1.38 + c * 0.18, 16, 0.015, 0.985);
        const cGeo = makeTaperedTube(cPath, 0.036, 16, 6, { normalHint: [0, 1, 0] });
        const conduit = makeMesh(`tunnel_wall_conduit_${c + 1}`, cGeo, matIron);
        animGroup.add(conduit);
    }

    // 10. Optional inner-tunnel maintenance catwalk, safety handrail & trackside signal
    if (hasSideCatwalk) {
        const cwPath = buildArcPath(L.rCatwalk, L.baseH - 0.01, 16, 0.015, 0.985);
        const cwProf = [
            [0, -0.26], [L.catwalkY - L.baseH + 0.01, -0.26],
            [L.catwalkY - L.baseH + 0.01, 0.34], [0, 0.34]
        ];
        const cwGeo = makeLoftSurface(
            cwPath,
            [{ t: 0, profile: cwProf }, { t: 1, profile: cwProf }],
            { tubularSeg: 16, normalHint: [0, 1, 0], smoothCapNormals: false }
        );
        const catwalkMesh = markNamedPart(makeMesh('tunnel_side_catwalk', cwGeo, matRib));
        animGroup.add(catwalkMesh);

        const curbPath = buildArcPath(L.rCatwalk - 0.22, L.catwalkY + 0.025, 16, 0.015, 0.985);
        const curbGeo = makeTaperedTube(curbPath, 0.040, 16, 6, { profile: 'rect', normalHint: [0, 1, 0] });
        const catwalkCurb = makeMesh('catwalk_safety_curb', curbGeo, matSafety);
        animGroup.add(catwalkCurb);

        const railTopPath = buildArcPath(L.rCatwalk - 0.18, L.catwalkY + 0.88, 16, 0.04, 0.96);
        const handRailMesh = markNamedPart(makeMesh(
            'catwalk_safety_handrail',
            makeTaperedTube(railTopPath, 0.028, 16, 6, { normalHint: [0, 1, 0] }),
            matSafety
        ));
        animGroup.add(handRailMesh);

        const postGeo = makeRoundedBox(0.045, 0.90, 0.045, 0.008, 1, 2.6);
        for (let p = 0; p < 5; p++) {
            const t = 0.06 + (p / 4) * 0.88;
            const [px, py, pz] = arcPos(L.rCatwalk - 0.18, t, L.catwalkY + 0.43);
            const post = makeMesh(`catwalk_post_${p + 1}`, postGeo, matIron);
            post.position.set(px, py, pz);
            post.rotation.y = arcYaw(t);
            animGroup.add(post);
        }
        postGeo.dispose();

        // Trackside exit signal beacon inside inner bore
        const [sigX, sigY, sigZ] = arcPos(L.rCenter - L.innerHalfW + 0.26, 0.88, L.baseH + 0.72);
        const sigYaw = arcYaw(0.88);
        const sigPole = markNamedPart(makeMesh('trackside_signal_pole', makeRoundedBox(0.08, 1.48, 0.08, 0.012, 1, 2.6), matIron));
        sigPole.position.set(sigX, sigY, sigZ);
        sigPole.rotation.y = sigYaw;
        animGroup.add(sigPole);

        const sigHead = markNamedPart(makeMesh('trackside_signal_head', makeRoundedBox(0.24, 0.50, 0.20, 0.020, 1, 2.6), matIron));
        sigHead.position.set(sigX, L.baseH + 1.56, sigZ);
        sigHead.rotation.y = sigYaw;
        animGroup.add(sigHead);

        const sigLensGreen = makeMesh('trackside_signal_lens_green', makeRoundedBox(0.11, 0.11, 0.05, 0.022, 1, 2.6), matSignal, false);
        sigLensGreen.position.set(sigX + 0.09, L.baseH + 1.66, sigZ + 0.04);
        sigLensGreen.rotation.y = sigYaw;
        animGroup.add(sigLensGreen);

        const sigLensAmber = makeMesh('trackside_signal_lens_amber', makeRoundedBox(0.11, 0.11, 0.05, 0.022, 1, 2.6), matGlow, false);
        sigLensAmber.position.set(sigX + 0.09, L.baseH + 1.46, sigZ + 0.04);
        sigLensAmber.rotation.y = sigYaw;
        animGroup.add(sigLensAmber);
    }

    // 11. Exterior diorama details: ventilation stack, recessed drain, and corner transformer cabinet
    const [vx, , vz] = arcPos(L.rCenter + 0.18, 0.5, 0);
    const ventBaseY = L.baseH + L.archH + L.wallThick - 0.12;
    const ventStack = markNamedPart(makeMesh(
        'tunnel_vent_stack',
        bakeConvexEdgeHighlight(makeRoundedBox(0.96, 0.62, 0.96, 0.030, 1, 2.6)),
        matRib
    ));
    ventStack.position.set(vx, ventBaseY + 0.31, vz);
    ventStack.rotation.y = arcYaw(0.5);
    animGroup.add(ventStack);

    const ventGrate = markNamedPart(makeMesh(
        'tunnel_vent_grate',
        makeRecessedPanel(0.76, 0.10, 0.76, 0.07, 0.06, 0.010, { upAxis: '+y' }),
        matIron
    ));
    ventGrate.position.set(vx, ventBaseY + 0.62, vz);
    ventGrate.rotation.y = arcYaw(0.5);
    animGroup.add(ventGrate);

    const outerDrain = markNamedPart(makeMesh(
        'outer_shoulder_drain',
        makeRecessedPanel(0.72, 0.08, 0.72, 0.06, 0.05, 0.008, { upAxis: '+y' }),
        matIron
    ));
    outerDrain.position.set(-2.12, L.baseH - 0.01, 2.12);
    animGroup.add(outerDrain);

    const outerSump = markNamedPart(makeMesh(
        'outer_utility_box',
        bakeConvexEdgeHighlight(makeRoundedBox(0.78, 0.68, 0.56, 0.024, 1, 2.6)),
        matIron
    ));
    outerSump.position.set(-2.10, L.baseH + 0.32, 1.05);
    outerSump.rotation.y = Math.PI * 0.25;
    animGroup.add(outerSump);

    const sumpStripe = makeMesh('outer_utility_stripe', makeRoundedBox(0.68, 0.08, 0.58, 0.008, 1, 2.6), matSafety);
    sumpStripe.position.set(-2.10, L.baseH + 0.54, 1.05);
    sumpStripe.rotation.y = Math.PI * 0.25;
    animGroup.add(sumpStripe);

    const innerCabinet = markNamedPart(makeMesh(
        'inner_corner_transformer',
        bakeConvexEdgeHighlight(makeRecessedPanel(0.66, 0.92, 0.54, 0.055, 0.05, 0.012, { upAxis: '+z' })),
        matIron
    ));
    innerCabinet.position.set(2.42, L.baseH + 0.44, -2.42);
    innerCabinet.rotation.y = -Math.PI * 0.25;
    animGroup.add(innerCabinet);

    const [conEndX, , conEndZ] = arcPos(L.rCenter - L.outerHalfW + 0.08, 0.5, 0);
    makeStrutBetween(
        'transformer_feed_conduit',
        [2.32, L.baseH + 0.62, -2.32],
        [conEndX, L.baseH + 0.62, conEndZ],
        0.045,
        matIron,
        { embed: 0.04, radialSeg: 6, parent: animGroup }
    );

    // Modular 6.0m track sockets (entry at -Z, exit at +X)
    addSocket('entry_port', animGroup, [0, L.railTopY, -L.snap * 0.5], [0, Math.PI, 0], { accepts: ['road_port', 'rail_port'] });
    addSocket('exit_port', animGroup, [L.snap * 0.5, L.railTopY, 0], [0, Math.PI * 0.5, 0], { accepts: ['road_port', 'rail_port'] });

    // Analytical physics colliders
    addAutoCollider(baseSlab, { name: 'col_tunnel_base', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(tunnelVault, { name: 'col_tunnel_vault', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(ventStack, { name: 'col_vent_stack', type: 'box', parentNode: animGroup, layer: 'architecture' });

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