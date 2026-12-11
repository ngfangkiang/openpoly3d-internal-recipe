// Asset: jump_launch_ramp | Pack: racing_pack | OpenPoly3D V1.0 Recipe
// Archetype: road_track_bridge (#13) | Rig: static_diorama | Grid: 8.0m locked

export const meta = {
    id: 'jump_launch_ramp',
    name: 'Jump Launch Ramp',
    pack: 'racing_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 8.0,
    placement: { surface: 'floor', clearanceRadius: 4.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_track_8m', 'jump_launch_ramp', 'boost_surface'],
    sceneTags: ['racing', 'track', 'ramp', 'jump', 'stunt', 'motorsport', 'modular'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'apex_motorsport', options: ['apex_motorsport', 'stunt_hazard', 'cyber_nitro'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        rampHeight: { type: 'number', group: 'proportion', default: 1.85, min: 1.20, max: 2.50, step: 0.15 },
        chevronCount: { type: 'number', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        hasSideBarriers: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Apex Motorsport Ramp', values: { colorway: 'apex_motorsport', accentColor: '', rampHeight: 1.85, chevronCount: 4, hasSideBarriers: true, nightMode: false } },
        compact_min: { label: 'Low Open Stunt Kicker', values: { colorway: 'stunt_hazard', accentColor: '', rampHeight: 1.20, chevronCount: 3, hasSideBarriers: false, nightMode: false } },
        grand_max: { label: 'Grand Mega Launch', values: { colorway: 'apex_motorsport', accentColor: '', rampHeight: 2.50, chevronCount: 5, hasSideBarriers: true, nightMode: false } },
        night_or_state: { label: 'Cyber Nitro Night', values: { colorway: 'cyber_nitro', accentColor: '#00E5FF', rampHeight: 1.95, chevronCount: 4, hasSideBarriers: true, nightMode: true } },
        alt_silhouette: { label: 'Open Hazard Skyjump', values: { colorway: 'stunt_hazard', accentColor: '#FF9E2C', rampHeight: 2.20, chevronCount: 5, hasSideBarriers: false, nightMode: false } }
    },
    relatedAssets: ['boost_pad_straight', 'banked_hairpin_turn', 'start_finish_gantry', 'stunt_landing_ramp'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile, makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['apex_motorsport', 'stunt_hazard', 'cyber_nitro'], 'apex_motorsport');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const rampHeight = clamp(options.rampHeight, 1.20, 2.50, 1.85);
    const chevronCount = clampInt(options.chevronCount, 3, 5, 4);
    const hasSideBarriers = options.hasSideBarriers !== undefined ? Boolean(options.hasSideBarriers) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, rampHeight, chevronCount, hasSideBarriers, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        apex_motorsport: {
            asphalt: '#2E333B', concrete: '#7D848F', kerbA: '#C93B4B', kerbB: '#F2F4F7',
            chevron: '#FFB82E', steel: '#B8C4D0', darkMetal: '#3A414A', rubber: '#262A30', glow: '#FF9E2C'
        },
        stunt_hazard: {
            asphalt: '#32363E', concrete: '#757B84', kerbA: '#E59A1A', kerbB: '#2A2E35',
            chevron: '#FF5A2C', steel: '#AEB8C4', darkMetal: '#343A42', rubber: '#23272C', glow: '#FF6B2B'
        },
        cyber_nitro: {
            asphalt: '#1C212B', concrete: '#363E4D', kerbA: '#00C8E6', kerbB: '#252C38',
            chevron: '#00E5FF', steel: '#7A889B', darkMetal: '#272E3A', rubber: '#191D24', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.apex_motorsport;
    const glowHex = resolveHex(accentColor, pal.glow);

    const snap = 8.0;
    const halfSnap = snap * 0.5;
    const entryLen = 1.60;
    const rampStartZ = -halfSnap + entryLen;
    const rampLen = snap - entryLen;
    const deckH = 0.20;
    const rise = rampHeight - deckH;
    const launchSlope = (2 * rise) / rampLen;

    const L = strictLayout({
        snap,
        halfSnap,
        totalW: 8.0,
        trackW: 5.60,
        kerbW: 0.50,
        apronW: 0.70,
        deckH,
        deckThick: 0.22,
        entryLen,
        rampStartZ,
        rampLen,
        rampH: rampHeight,
        rise,
        launchSlope,
        launchPitchRad: Math.atan(launchSlope),
        avgSlopeRad: Math.atan(rise / rampLen),
        apronH: deckH + 0.06,
        underSlabH: 0.14,
        chevronCount,
        hasSideBarriers: hasSideBarriers ? 1 : 0,
        rTire: 0.24,
        rTireTube: 0.11,
        rBolt: 0.032,
        rStrut: 0.055
    });

    const evalRampY = (z) => {
        if (z <= L.rampStartZ) return L.deckH;
        const t = Math.min(1, Math.max(0, (z - L.rampStartZ) / L.rampLen));
        return L.deckH + L.rise * t * t;
    };
    const evalRampSlope = (z) => {
        if (z <= L.rampStartZ) return 0;
        const t = Math.min(1, Math.max(0, (z - L.rampStartZ) / L.rampLen));
        return (2 * L.rise * t) / L.rampLen;
    };

    const matAsphalt = makeMat('mat_ramp_asphalt', 'stone_mineral', {
        color: pal.asphalt, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matConcrete = makeMat('mat_ramp_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.84, metalness: 0.04,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matKerbA = makeMat('mat_ramp_kerb_a', 'primary_surface', {
        color: pal.kerbA, roughness: 0.48, metalness: 0.04
    });
    const matKerbB = makeMat('mat_ramp_kerb_b', 'secondary_trim', {
        color: pal.kerbB, roughness: 0.50, metalness: 0.04
    });
    const matChevron = makeMat('mat_ramp_chevron', 'primary_surface', {
        color: pal.chevron, roughness: 0.44, metalness: 0.06
    });
    const matSteel = makeMat('mat_ramp_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90,
        microTexture: true, microKind: 'metal'
    });
    const matDarkMetal = makeMat('mat_ramp_dark_metal', 'metal_hardware', {
        color: pal.darkMetal, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
    });
    const matRubber = makeMat('mat_ramp_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.76, metalness: 0.03,
        microTexture: true, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_ramp_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });

    const matLaunchDecal = makeCanvasDecal('decal_launch_zone', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.88)';
        ctx.fillRect(24, 18, w - 48, 16);
        ctx.fillRect(24, h - 34, w - 48, 16);
        ctx.fillStyle = pal.chevron;
        for (let i = 0; i < 6; i++) {
            const sx = 32 + i * 76;
            ctx.beginPath();
            ctx.moveTo(sx, 50);
            ctx.lineTo(sx + 44, 50);
            ctx.lineTo(sx + 24, 76);
            ctx.lineTo(sx - 20, 76);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#F2F4F7';
        ctx.font = 'bold 56px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('LAUNCH ZONE', w * 0.5, h * 0.62, w - 64);
    }, { width: 512, height: 256, roughness: 0.64, polygonOffset: true });

    const matFasciaDecal = makeCanvasDecal('decal_ramp_fascia', (ctx, w, h) => {
        ctx.fillStyle = '#252930';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.chevron;
        for (let x = -h; x < w + h; x += 64) {
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x + 32, 0);
            ctx.lineTo(x + 32 - h * 0.5, h);
            ctx.lineTo(x - h * 0.5, h);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#1C2026';
        ctx.fillRect(w * 0.22, h * 0.18, w * 0.56, h * 0.64);
        ctx.strokeStyle = '#F2F4F7';
        ctx.lineWidth = 4;
        ctx.strokeRect(w * 0.22, h * 0.18, w * 0.56, h * 0.64);
        ctx.fillStyle = '#F2F4F7';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('JUMP RAMP', w * 0.5, h * 0.52, w * 0.50);
    }, { width: 512, height: 128, roughness: 0.56, transparent: false, polygonOffset: true });

    const matPylonSign = makeCanvasDecal('decal_pylon_sign', (ctx, w, h) => {
        ctx.fillStyle = '#22262E';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.chevron;
        ctx.lineWidth = 14;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = pal.chevron;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, 42);
        ctx.lineTo(w * 0.78, 122);
        ctx.lineTo(w * 0.62, 122);
        ctx.lineTo(w * 0.62, 178);
        ctx.lineTo(w * 0.38, 178);
        ctx.lineTo(w * 0.38, 122);
        ctx.lineTo(w * 0.22, 122);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#F2F4F7';
        ctx.font = 'bold 40px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BOOST', w * 0.5, 218, w - 48);
    }, { width: 256, height: 256, roughness: 0.46, transparent: false, polygonOffset: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.apex_motorsport;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ramp_asphalt) matByName.mat_ramp_asphalt.color.set(p.asphalt);
        if (matByName.mat_ramp_concrete) matByName.mat_ramp_concrete.color.set(p.concrete);
        if (matByName.mat_ramp_kerb_a) matByName.mat_ramp_kerb_a.color.set(p.kerbA);
        if (matByName.mat_ramp_kerb_b) matByName.mat_ramp_kerb_b.color.set(p.kerbB);
        if (matByName.mat_ramp_chevron) matByName.mat_ramp_chevron.color.set(p.chevron);
        if (matByName.mat_ramp_steel) matByName.mat_ramp_steel.color.set(p.steel);
        if (matByName.mat_ramp_dark_metal) matByName.mat_ramp_dark_metal.color.set(p.darkMetal);
        if (matByName.mat_ramp_rubber) matByName.mat_ramp_rubber.color.set(p.rubber);
        if (matByName.mat_ramp_glow) {
            matByName.mat_ramp_glow.color.set(g);
            setDayEmissive(matByName.mat_ramp_glow, g, 0.28);
            setNightEmissive(matByName.mat_ramp_glow, g, 1.50);
        }
    });

    // 1. Primary Flat Approach Deck (z in [-4.0, -2.4], flush -Z seam)
    const entryDeck = markNamedPart(makeMesh(
        'ramp_entry_deck',
        makeRoundedBox(L.trackW, L.deckH, L.entryLen, 0.015, { segments: 1, smoothness: 2.6, flatAxes: ['z'] }),
        matAsphalt
    ));
    entryDeck.position.set(0, L.deckH * 0.5, -L.halfSnap + L.entryLen * 0.5);
    animGroup.add(entryDeck);

    mountSurfaceDecal('decal_launch_zone_mesh', entryDeck, matLaunchDecal, [3.10, 1.24], {
        face: '+y', surfaceOffset: 0.0045, conformToSurface: false
    });

    // 2. Primary Curved Kicker Ramp Deck (z in [-2.4, +4.0], exact 8.0m lock)
    const rampBevel = 0.015;
    const curveSegs = 14;
    const rampPts = [];
    for (let i = 0; i <= curveSegs; i++) {
        const u = i / curveSegs;
        const z = (L.rampStartZ + rampBevel) + u * (L.rampLen - rampBevel * 2);
        rampPts.push([z, evalRampY(z) - rampBevel]);
    }
    for (let i = curveSegs; i >= 0; i--) {
        const u = i / curveSegs;
        const z = (L.rampStartZ + rampBevel) + u * (L.rampLen - rampBevel * 2);
        const yBot = Math.max(rampBevel + 0.005, evalRampY(z) - L.deckThick + rampBevel);
        rampPts.push([z, yBot]);
    }
    const rampDeckGeo = makeBeveledExtrude(rampPts, L.trackW - rampBevel * 2, rampBevel, {
        axis: 'x', bevelSegments: 2, smoothBevel: true, bevelHighlight: 0.10
    });
    const rampDeck = markNamedPart(makeMesh('ramp_curved_deck', rampDeckGeo, matAsphalt));
    animGroup.add(rampDeck);

    // 3. Ground Foundation Slab & Outer Concrete Aprons (flush Z seams)
    const underSlab = markNamedPart(makeMesh(
        'ramp_foundation_slab',
        makeRoundedBox(L.trackW + L.kerbW * 2 - 0.04, L.underSlabH, L.rampLen - 0.04, 0.015, { segments: 1, smoothness: 2.5 }),
        matConcrete
    ));
    underSlab.position.set(0, L.underSlabH * 0.5, L.rampStartZ + L.rampLen * 0.5);
    animGroup.add(underSlab);

    const drainGeo = makeRecessedPanel(0.36, 0.06, 0.54, 0.045, 0.036, 0.006, { upAxis: '+y' });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const apronX = sgn * (L.trackW * 0.5 + L.kerbW + L.apronW * 0.5);
        const apron = markNamedPart(makeMesh(
            `ramp_outer_apron_${tag}`,
            makeRoundedBox(L.apronW, L.apronH, L.snap, 0.018, { segments: 1, smoothness: 2.6, flatAxes: ['z'] }),
            matConcrete
        ));
        apron.position.set(apronX, L.apronH * 0.5, 0);
        animGroup.add(apron);

        const drain = markNamedPart(makeMesh(`ramp_entry_drain_${tag}`, drainGeo, matDarkMetal));
        drain.position.set(sgn * (L.trackW * 0.5 - 0.28), L.deckH - 0.022, -L.halfSnap + 0.80);
        animGroup.add(drain);
    }
    drainGeo.dispose();

    // 4. Under-Ramp Steel Truss Support Columns, Cross-Braces & Front Bulkhead
    const pierZs = [0.20, 2.05, 3.62];
    const pierXs = [-2.52, -0.92, 0.92, 2.52];
    const footPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28, 0.08, 0.28, 0.012, 1, 2.5));
    for (let zi = 0; zi < pierZs.length; zi++) {
        const pz = pierZs[zi];
        const yTop = evalRampY(pz) - L.deckThick + 0.05;
        const colH = Math.max(0.18, yTop - 0.10);
        const colGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16, colH, 0.18, 0.014, 1, 2.5));
        for (let xi = 0; xi < pierXs.length; xi++) {
            const px = pierXs[xi];
            const col = makeMesh(`truss_column_${zi}_${xi}`, colGeo, matDarkMetal);
            col.position.set(px, 0.10 + colH * 0.5, pz);
            animGroup.add(col);

            const pad = makeMesh(`truss_footpad_${zi}_${xi}`, footPadGeo, matSteel);
            pad.position.set(px, L.underSlabH + 0.02, pz);
            animGroup.add(pad);
        }
        colGeo.dispose();

        // Lateral steel cross-beam & X-bracing under ramp
        if (colH > 0.35) {
            const yMidTop = Math.max(0.32, yTop - 0.12);
            makeStrutBetween(`truss_crossbeam_${zi}`, [-2.52, yMidTop, pz], [2.52, yMidTop, pz], L.rStrut, matSteel, {
                embed: 0.04, radialSeg: 8, parent: animGroup
            });
            makeStrutBetween(`truss_diag_a_${zi}`, [-2.52, 0.20, pz], [-0.92, yMidTop, pz], L.rStrut * 0.72, matDarkMetal, {
                embed: 0.03, radialSeg: 8, parent: animGroup
            });
            makeStrutBetween(`truss_diag_b_${zi}`, [2.52, 0.20, pz], [0.92, yMidTop, pz], L.rStrut * 0.72, matDarkMetal, {
                embed: 0.03, radialSeg: 8, parent: animGroup
            });
        }
        // Longitudinal stringers connecting piers
        if (zi > 0) {
            const prevZ = pierZs[zi - 1];
            const prevTop = evalRampY(prevZ) - L.deckThick + 0.02;
            const curTop = evalRampY(pz) - L.deckThick + 0.02;
            for (const sgn of [-1, 1]) {
                const sx = sgn * 2.52;
                makeStrutBetween(`truss_stringer_${zi}_${sgn > 0 ? 'l' : 'r'}`, [sx, prevTop - 0.08, prevZ], [sx, curTop - 0.08, pz], L.rStrut * 0.9, matSteel, {
                    embed: 0.04, radialSeg: 8, parent: animGroup
                });
                if (curTop > 0.55) {
                    makeStrutBetween(`truss_sidebrace_${zi}_${sgn > 0 ? 'l' : 'r'}`, [sx, 0.20, prevZ], [sx, curTop - 0.16, pz], L.rStrut * 0.70, matDarkMetal, {
                        embed: 0.03, radialSeg: 8, parent: animGroup
                    });
                }
            }
        }
    }
    footPadGeo.dispose();

    // Front Launch Bulkhead & Steel Lip Plate + Bolts
    const bulkheadH = Math.max(0.55, L.rampH - L.deckThick - L.underSlabH + 0.06);
    const bulkhead = markNamedPart(makeMesh(
        'ramp_launch_bulkhead',
        makeRecessedPanel(L.trackW - 0.24, bulkheadH, 0.24, 0.14, 0.09, 0.015, { upAxis: '+z' }),
        matDarkMetal
    ));
    bulkhead.position.set(0, L.underSlabH + bulkheadH * 0.5 - 0.02, L.halfSnap - 0.22);
    animGroup.add(bulkhead);

    mountSurfaceDecal('decal_ramp_fascia_mesh', bulkhead, matFasciaDecal, [3.60, Math.min(0.62, bulkheadH * 0.48)], {
        face: '+z', insideRecess: true, recessDepth: 0.09, surfaceOffset: 0.005, conformToSurface: false
    });

    const lipPlate = markNamedPart(makeMesh(
        'ramp_launch_lip_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(L.trackW + 0.06, 0.048, 0.34, 0.010, 1, 2.6)),
        matSteel
    ));
    lipPlate.position.set(0, L.rampH - 0.012, L.halfSnap - 0.18);
    lipPlate.rotation.x = -L.launchPitchRad;
    animGroup.add(lipPlate);

    const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.036, 6);
    for (let bi = 0; bi < 8; bi++) {
        const bx = -2.45 + bi * 0.70;
        const bolt = makeMesh(`lip_hex_bolt_${bi + 1}`, boltGeo, matDarkMetal);
        bolt.position.set(bx, L.rampH + 0.010, L.halfSnap - 0.18);
        bolt.rotation.x = -L.launchPitchRad;
        animGroup.add(bolt);
    }
    boltGeo.dispose();

    // 5. Alternating Apex Kerbs (Entry + Curved Ramp)
    const kerbEntryGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.kerbW, L.deckH + 0.07, 0.78, 0.022, 1, 2.5));
    const rampKerbCount = 8;
    const kerbSegLen = L.rampLen / rampKerbCount;
    const kerbSlopeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.kerbW, 0.14, kerbSegLen * 0.96, 0.022, 1, 2.5));
    const kerbSupportGeo = makeRoundedBox(L.kerbW - 0.08, 0.10, kerbSegLen * 0.88, 0.012, 1, 2.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const kx = sgn * (L.trackW * 0.5 + L.kerbW * 0.5);
        for (let ei = 0; ei < 2; ei++) {
            const ez = -L.halfSnap + 0.40 + ei * 0.80;
            const kMesh = makeMesh(`kerb_entry_${tag}_${ei}`, kerbEntryGeo, ei % 2 === 0 ? matKerbA : matKerbB);
            kMesh.position.set(kx, (L.deckH + 0.07) * 0.5, ez);
            animGroup.add(kMesh);
        }
        for (let ki = 0; ki < rampKerbCount; ki++) {
            const kz = L.rampStartZ + (ki + 0.5) * kerbSegLen;
            const ky = evalRampY(kz);
            const kPitch = -Math.atan(evalRampSlope(kz));
            const kMat = ki % 2 === 0 ? matKerbA : matKerbB;
            const kBlock = makeMesh(`kerb_ramp_${tag}_${ki}`, kerbSlopeGeo, kMat);
            kBlock.position.set(kx, ky + 0.02, kz);
            kBlock.rotation.x = kPitch;
            animGroup.add(kBlock);

            if (ky > L.apronH + 0.10) {
                const strutH = ky - L.apronH + 0.04;
                const kPost = makeMesh(`kerb_post_${tag}_${ki}`, kerbSupportGeo, matDarkMetal);
                kPost.scale.set(1, strutH / 0.10, 1);
                kPost.position.set(kx, L.apronH + strutH * 0.5 - 0.02, kz);
                animGroup.add(kPost);
            }
        }
    }
    kerbEntryGeo.dispose();
    kerbSlopeGeo.dispose();
    kerbSupportGeo.dispose();

    // 6. Raised Solid Boost Chevrons (>= 0.012m proud, no polygonOffset) & LED Strip Pods
    const chevBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.55, 0.026, 0.24, 0.006, 1, 2.6));
    const ledPodGeo = makeRoundedBox(0.14, 0.034, 0.36, 0.008, 1, 2.6);
    for (let ci = 0; ci < L.chevronCount; ci++) {
        const u = (ci + 0.55) / (L.chevronCount + 0.15);
        const cz = L.rampStartZ + 0.45 + u * (L.rampLen - 0.95);
        const cy = evalRampY(cz);
        const cPitch = -Math.atan(evalRampSlope(cz));

        const chevGroup = new THREE.Group();
        chevGroup.name = `boost_chevron_row_${ci + 1}`;
        chevGroup.position.set(0, cy + 0.010, cz);
        chevGroup.rotation.x = cPitch;

        for (const sgn of [-1, 1]) {
            const wing = makeMesh(`boost_chevron_${ci + 1}_${sgn > 0 ? 'l' : 'r'}`, chevBarGeo, matChevron);
            wing.position.set(sgn * 0.64, 0, -0.14);
            wing.rotation.y = sgn * 0.42;
            chevGroup.add(wing);

            const pod = makeMesh(`boost_led_pod_${ci + 1}_${sgn > 0 ? 'l' : 'r'}`, ledPodGeo, matGlow, false);
            pod.position.set(sgn * (L.trackW * 0.5 - 0.24), 0.008, 0);
            chevGroup.add(pod);
        }
        animGroup.add(chevGroup);
    }
    chevBarGeo.dispose();
    ledPodGeo.dispose();

    // 7. Optional Side Barriers, Low-Poly Tire Stacks & Launch Beacon Pylons
    if (hasSideBarriers) {
        const postBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.10, 0.14, 0.012, 1, 2.5));
        const tireGeo = new THREE.TorusGeometry(L.rTire, L.rTireTube, 7, 10);
        const pylonCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28, 0.18, 0.28, 0.020, 1, 2.5));
        const beaconLensGeo = makeRoundedBox(0.22, 0.26, 0.12, 0.016, 1, 2.5);
        const signBoardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56, 0.56, 0.06, 0.014, 1, 2.5));

        const barrierZs = [-3.40, -2.00, -0.30, 1.50, 3.30];
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const bx = sgn * (L.trackW * 0.5 + L.kerbW + 0.24);
            const railPts = [];

            for (let pi = 0; pi < barrierZs.length; pi++) {
                const bz = barrierZs[pi];
                const topY = evalRampY(bz) + 0.64;
                const postH = topY - L.apronH + 0.06;
                const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.10, postH, 0.10, 0.012, 1, 2.5));
                const post = makeMesh(`barrier_post_${tag}_${pi}`, postGeo, matDarkMetal);
                post.position.set(bx, L.apronH + postH * 0.5 - 0.03, bz);
                animGroup.add(post);
                postGeo.dispose();

                const pBase = makeMesh(`barrier_base_${tag}_${pi}`, postBaseGeo, matSteel);
                pBase.position.set(bx, L.apronH + 0.03, bz);
                animGroup.add(pBase);

                railPts.push([bx - sgn * 0.05, topY - 0.12, bz]);
            }

            for (let ri = 0; ri < railPts.length - 1; ri++) {
                makeStrutBetween(`guardrail_upper_${tag}_${ri}`, railPts[ri], railPts[ri + 1], 0.048, matSteel, {
                    embed: 0.03, radialSeg: 8, parent: animGroup
                });
                const pA = [railPts[ri][0], railPts[ri][1] - 0.24, railPts[ri][2]];
                const pB = [railPts[ri + 1][0], railPts[ri + 1][1] - 0.24, railPts[ri + 1][2]];
                makeStrutBetween(`guardrail_lower_${tag}_${ri}`, pA, pB, 0.038, matKerbA, {
                    embed: 0.03, radialSeg: 8, parent: animGroup
                });
            }

            // Lean low-poly tire barrier stacks on entry apron
            const tireZs = [-3.35, -2.72, -2.08];
            for (let ti = 0; ti < tireZs.length; ti++) {
                for (let stack = 0; stack < 2; stack++) {
                    const tire = makeMesh(`tire_barrier_${tag}_${ti}_${stack}`, tireGeo, matRubber);
                    tire.rotation.x = Math.PI * 0.5;
                    tire.rotation.z = (rand() - 0.5) * 0.25;
                    tire.position.set(
                        sgn * (L.trackW * 0.5 + L.kerbW + 0.36),
                        L.apronH + L.rTireTube + stack * (L.rTireTube * 1.92) - 0.01,
                        tireZs[ti]
                    );
                    animGroup.add(tire);
                }
            }

            // Launch Lip Beacon Pylons
            const pylonZ = 3.45;
            const pylonX = sgn * (L.trackW * 0.5 + L.kerbW + 0.36);
            const pylonH = L.rampH + 0.92 - L.apronH;
            const pylonBody = markNamedPart(makeMesh(
                `launch_pylon_${tag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.24, pylonH, 0.24, 0.020, 1, 2.5)),
                matDarkMetal
            ));
            pylonBody.position.set(pylonX, L.apronH + pylonH * 0.5 - 0.03, pylonZ);
            animGroup.add(pylonBody);

            const pylonCap = makeMesh(`launch_pylon_cap_${tag}`, pylonCapGeo, matSteel);
            pylonCap.position.set(pylonX, L.apronH + pylonH + 0.04, pylonZ);
            animGroup.add(pylonCap);

            const beacon = makeMesh(`launch_beacon_${tag}`, beaconLensGeo, matGlow, false);
            beacon.position.set(pylonX, L.apronH + pylonH - 0.24, pylonZ - 0.11);
            animGroup.add(beacon);

            const signBoard = markNamedPart(makeMesh(`launch_sign_${tag}`, signBoardGeo, matDarkMetal));
            signBoard.position.set(pylonX - sgn * 0.16, L.rampH + 0.42, pylonZ - 0.08);
            signBoard.rotation.y = sgn * 0.30;
            animGroup.add(signBoard);

            mountSurfaceDecal(`decal_pylon_sign_${tag}`, signBoard, matPylonSign, [0.50, 0.50], {
                face: '-z', surfaceOffset: 0.0045, conformToSurface: false
            });
        }
        postBaseGeo.dispose();
        tireGeo.dispose();
        pylonCapGeo.dispose();
        beaconLensGeo.dispose();
        signBoardGeo.dispose();
    }

    // 8. Asymmetric Trackside Detail (Left Speed-Trap Sensor, Right Caution Cones)
    const radarPost = markNamedPart(makeMesh(
        'trackside_radar_post',
        bakeConvexEdgeHighlight(makeRoundedBox(0.12, 0.96, 0.12, 0.014, 1, 2.5)),
        matDarkMetal
    ));
    radarPost.position.set(L.trackW * 0.5 + L.kerbW + 0.42, L.apronH + 0.46, 0.65);
    animGroup.add(radarPost);

    const radarHead = markNamedPart(makeMesh(
        'trackside_radar_unit',
        makeRecessedPanel(0.30, 0.24, 0.22, 0.035, 0.035, 0.012, { upAxis: '-z' }),
        matSteel
    ));
    radarHead.position.set(L.trackW * 0.5 + L.kerbW + 0.42, L.apronH + 0.98, 0.65);
    radarHead.rotation.y = -0.22;
    animGroup.add(radarHead);

    const radarLens = makeMesh('trackside_radar_lens', makeRoundedBox(0.18, 0.12, 0.04, 0.008, 1, 2.5), matGlow, false);
    radarLens.position.set(L.trackW * 0.5 + L.kerbW + 0.40, L.apronH + 0.98, 0.54);
    radarLens.rotation.y = -0.22;
    animGroup.add(radarLens);

    const coneBaseGeo = makeRoundedBox(0.28, 0.04, 0.28, 0.008, 1, 2.5);
    const coneBodyGeo = new THREE.ConeGeometry(0.11, 0.42, 8);
    const coneOffsets = [[-3.68, 0.35], [-3.54, 0.85]];
    for (let i = 0; i < coneOffsets.length; i++) {
        const [cx, cz] = coneOffsets[i];
        const cBase = makeMesh(`caution_cone_base_${i + 1}`, coneBaseGeo, matRubber);
        cBase.position.set(cx, L.apronH + 0.015, cz);
        animGroup.add(cBase);

        const cBody = makeMesh(`caution_cone_body_${i + 1}`, coneBodyGeo, matKerbA);
        cBody.position.set(cx, L.apronH + 0.23, cz);
        cBody.rotation.z = (rand() - 0.5) * 0.06;
        animGroup.add(cBody);
    }
    coneBaseGeo.dispose();
    coneBodyGeo.dispose();

    // 9. Sockets & Analytical Colliders (OBB-aligned for Ramp Slope)
    addSocket('entry_port', animGroup, [0, L.deckH, -L.halfSnap], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.rampH, L.halfSnap], [-L.launchPitchRad, 0, 0], { accepts: ['road_port'] });

    addCollider({
        name: 'col_entry_deck',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.deckH * 0.5, -L.halfSnap + L.entryLen * 0.5],
        halfExtents: [L.totalW * 0.5, L.deckH * 0.5, L.entryLen * 0.5],
        layer: 'terrain'
    });

    const slopeChord = Math.hypot(L.rampLen, L.rise);
    addCollider({
        name: 'col_ramp_slope',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.deckH + L.rise * 0.5 - 0.10, L.rampStartZ + L.rampLen * 0.5],
        rot: [-L.avgSlopeRad, 0, 0],
        halfExtents: [(L.trackW + L.kerbW * 2) * 0.5, 0.14, slopeChord * 0.5],
        layer: 'terrain'
    });

    addCollider({
        name: 'col_ramp_foundation',
        type: 'box',
        parentNode: animGroup,
        center: [0, (L.rampH - L.deckThick) * 0.45, L.rampStartZ + L.rampLen * 0.62],
        halfExtents: [L.trackW * 0.48, (L.rampH - L.deckThick) * 0.45, L.rampLen * 0.36],
        layer: 'architecture'
    });

    if (hasSideBarriers) {
        for (const sgn of [-1, 1]) {
            addCollider({
                name: `col_barrier_${sgn > 0 ? 'l' : 'r'}`,
                type: 'box',
                parentNode: animGroup,
                center: [sgn * (L.trackW * 0.5 + L.kerbW + 0.30), (L.rampH + 0.85) * 0.5, 0],
                halfExtents: [0.36, (L.rampH + 0.85) * 0.5, L.halfSnap],
                layer: 'architecture'
            });
        }
    }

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