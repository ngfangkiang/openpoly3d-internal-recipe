// Asset: school_merry_go_round | Pack: school_campus | OpenPoly3D V1.0 Recipe
// Vinyl-chibi school playground merry-go-round with rotating deck, curved grab rails,
// central steering wheel, optional curved bench seats, striped sun canopy, and perimeter safety sign.

export const meta = {
    id: 'school_merry_go_round',
    name: 'School Merry-Go-Round',
    pack: 'school_campus',
    archetype: 'ergonomic_furniture',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_playground', 'multi_seat_ride', 'campus_fixture'],
    sceneTags: ['school', 'campus', 'playground', 'merry_go_round', 'roundabout', 'carousel', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'campus_primary', options: ['campus_primary', 'pastel_recess', 'retro_park'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        handleCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 6, step: 1 },
        hasSeats: { type: 'boolean', group: 'structure', default: true },
        hasCanopy: { type: 'boolean', group: 'structure', default: false },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Primary Roundabout', values: { colorway: 'campus_primary', accentColor: '', handleCount: 6, hasSeats: true, hasCanopy: false, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact 4-Rail Spinner', values: { colorway: 'pastel_recess', accentColor: '', handleCount: 4, hasSeats: false, hasCanopy: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Shaded Carousel', values: { colorway: 'retro_park', accentColor: '', handleCount: 6, hasSeats: true, hasCanopy: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Twilight Campus Glow', values: { colorway: 'campus_primary', accentColor: '#FF9E2C', handleCount: 5, hasSeats: true, hasCanopy: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Pastel Parasol Edition', values: { colorway: 'pastel_recess', accentColor: '#00E5FF', handleCount: 4, hasSeats: true, hasCanopy: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['school_swing_set', 'school_playground_slide', 'school_seesaw_plank', 'school_campus_bench'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeStrutBetween, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['campus_primary', 'pastel_recess', 'retro_park'], 'campus_primary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const handleCount = clampInt(options.handleCount, 4, 6, 6);
    const hasSeats = options.hasSeats !== undefined ? Boolean(options.hasSeats) : true;
    const hasCanopy = options.hasCanopy !== undefined ? Boolean(options.hasCanopy) : false;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, handleCount, hasSeats, hasCanopy, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        campus_primary: {
            deck: '#E6ECEF',
            wedgeA: '#E54B4B',
            wedgeB: '#2F7AE5',
            rail: '#F4B942',
            seat: '#3B8C5A',
            pad: '#4A5562',
            steel: '#C4CFD9',
            canopyA: '#E54B4B',
            canopyB: '#FFF6E5',
            glow: '#FF9E2C'
        },
        pastel_recess: {
            deck: '#FFF6E8',
            wedgeA: '#FF8A80',
            wedgeB: '#6EC6CA',
            rail: '#FFD166',
            seat: '#8E7CC3',
            pad: '#566270',
            steel: '#D4DCE4',
            canopyA: '#6EC6CA',
            canopyB: '#FFF6E5',
            glow: '#00E5FF'
        },
        retro_park: {
            deck: '#D6D1C4',
            wedgeA: '#C94A38',
            wedgeB: '#2E6F5E',
            rail: '#D4A24C',
            seat: '#9C6B3F',
            pad: '#3E444C',
            steel: '#B8C4D0',
            canopyA: '#2E6F5E',
            canopyB: '#F2E5C6',
            glow: '#FFB84D'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.campus_primary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        handleCount,
        rDeck: 1.12 * S,
        rPad: 1.44 * S,
        padH: 0.06 * S,
        deckBaseY: 0.14 * S,
        deckThick: 0.11 * S,
        rHub: 0.20 * S,
        rWheel: 0.25 * S,
        wheelY: 0.84 * S,
        railTopY: 0.88 * S,
        seatY: 0.44 * S,
        canopyRimY: 1.88 * S,
        canopyTopY: 2.16 * S,
        rCanopy: 1.16 * S,
        rSign: 1.31 * S,
        smooth: roleProfile.smoothness || 2.45
    });

    const matPad = makeMat('mat_mgr_pad', 'stone_mineral', {
        color: pal.pad, roughness: 0.88, metalness: 0.02,
        microKind: 'rubber', weathering: 'subtle'
    });
    const matBaseSteel = makeMat('mat_mgr_base_steel', 'metal_hardware', {
        color: '#3A414A', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
    });
    const matDeck = makeMat('mat_mgr_deck', 'primary_surface', {
        color: pal.deck, roughness: 0.54, metalness: 0.16,
        aoAxis: 'radial_y', microKind: 'panel_lines'
    });
    const matWedgeA = makeMat('mat_mgr_wedge_a', 'primary_surface', {
        color: pal.wedgeA, roughness: 0.46, metalness: 0.08, aoAxis: 'radial_y'
    });
    const matWedgeB = makeMat('mat_mgr_wedge_b', 'secondary_trim', {
        color: pal.wedgeB, roughness: 0.46, metalness: 0.08, aoAxis: 'radial_y'
    });
    const matRail = makeMat('mat_mgr_rail', 'secondary_trim', {
        color: pal.rail, roughness: 0.36, metalness: 0.14, aoAxis: 'radial_y'
    });
    const matSeat = makeMat('mat_mgr_seat', 'wood_natural', {
        color: pal.seat, roughness: 0.68, metalness: 0.04,
        aoAxis: 'radial_y', microKind: 'rubber'
    });
    const matSteel = makeMat('mat_mgr_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.22, metalness: 0.56,
        hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matCanopyA = makeMat('mat_mgr_canopy_a', 'cloth_accent', {
        color: pal.canopyA, roughness: 0.78, metalness: 0.02,
        aoAxis: 'radial_y', microKind: 'cloth_fold'
    });
    const matCanopyB = makeMat('mat_mgr_canopy_b', 'cloth_accent', {
        color: pal.canopyB, roughness: 0.78, metalness: 0.02,
        aoAxis: 'radial_y', microKind: 'cloth_fold'
    });
    const matGlow = makeMat('mat_mgr_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08, aoAxis: 'radial_y',
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.campus_primary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mgr_pad) matByName.mat_mgr_pad.color.set(p.pad);
        if (matByName.mat_mgr_deck) matByName.mat_mgr_deck.color.set(p.deck);
        if (matByName.mat_mgr_wedge_a) matByName.mat_mgr_wedge_a.color.set(p.wedgeA);
        if (matByName.mat_mgr_wedge_b) matByName.mat_mgr_wedge_b.color.set(p.wedgeB);
        if (matByName.mat_mgr_rail) matByName.mat_mgr_rail.color.set(p.rail);
        if (matByName.mat_mgr_seat) matByName.mat_mgr_seat.color.set(p.seat);
        if (matByName.mat_mgr_steel) matByName.mat_mgr_steel.color.set(p.steel);
        if (matByName.mat_mgr_canopy_a) matByName.mat_mgr_canopy_a.color.set(p.canopyA);
        if (matByName.mat_mgr_canopy_b) matByName.mat_mgr_canopy_b.color.set(p.canopyB);
        if (matByName.mat_mgr_glow) {
            matByName.mat_mgr_glow.color.set(g);
            setDayEmissive(matByName.mat_mgr_glow, g, 0.22);
            setNightEmissive(matByName.mat_mgr_glow, g, 1.55);
        }
    });

    // ---- 1. Static Safety Rubber Pad & Central Bearing Pedestal ----
    const padGeo = makeLatheProfile([
        [0, 0],
        [L.rPad, 0],
        [L.rPad, L.padH * 0.62],
        [L.rPad - 0.045 * S, L.padH],
        [0, L.padH]
    ], 28);
    const safetyPad = markNamedPart(makeMesh('mgr_safety_pad', padGeo, matPad));
    animGroup.add(safetyPad);
    padGeo.dispose();

    const curbGeo = new THREE.TorusGeometry(L.rPad - 0.03 * S, 0.022 * S, 8, 28);
    curbGeo.rotateX(Math.PI * 0.5);
    const safetyCurb = makeMesh('mgr_safety_curb', curbGeo, matBaseSteel);
    safetyCurb.position.set(0, L.padH * 0.72, 0);
    animGroup.add(safetyCurb);
    curbGeo.dispose();

    const pedGeo = makeLatheProfile([
        [0, L.padH - 0.02 * S],
        [0.34 * S, L.padH - 0.02 * S],
        [0.34 * S, L.padH + 0.025 * S],
        [0.24 * S, L.padH + 0.045 * S],
        [0.21 * S, L.deckBaseY + 0.04 * S],
        [0, L.deckBaseY + 0.04 * S]
    ], 18);
    const bearingPedestal = markNamedPart(makeMesh('mgr_bearing_pedestal', pedGeo, matBaseSteel));
    animGroup.add(bearingPedestal);
    pedGeo.dispose();

    // ---- 2. Static Asymmetric Campus Safety Signpost (strictly outside 360 deg deck sweep) ----
    const signAng = -Math.PI * 0.72;
    const signX = Math.cos(signAng) * L.rSign;
    const signZ = Math.sin(signAng) * L.rSign;
    const signGroup = makeGroup('mgr_safety_sign_group');
    signGroup.position.set(signX, L.padH - 0.015 * S, signZ);
    signGroup.rotation.y = Math.PI * 0.22;
    animGroup.add(signGroup);

    const signFootGeo = makeLatheProfile([
        [0, 0], [0.085 * S, 0], [0.085 * S, 0.03 * S], [0.055 * S, 0.055 * S], [0, 0.055 * S]
    ], 12);
    const signFoot = makeMesh('mgr_sign_foot', signFootGeo, matBaseSteel);
    signGroup.add(signFoot);
    signFootGeo.dispose();

    const signPostH = 0.92 * S;
    const signPostGeo = makeLatheProfile([
        [0, 0.03 * S], [0.028 * S, 0.03 * S], [0.028 * S, signPostH], [0.036 * S, signPostH + 0.02 * S], [0, signPostH + 0.035 * S]
    ], 12);
    const signPost = markNamedPart(makeMesh('mgr_sign_post', signPostGeo, matBaseSteel));
    signGroup.add(signPost);
    signPostGeo.dispose();

    const signW = 0.34 * S, signH = 0.24 * S, signD = 0.036 * S;
    const signBoard = markNamedPart(makeMesh(
        'mgr_sign_board',
        bakeConvexEdgeHighlight(makeRoundedBox(signW, signH, signD, 0.012 * S, 2, L.smooth)),
        matBaseSteel
    ));
    signBoard.position.set(0, signPostH - 0.08 * S, 0.028 * S);
    signGroup.add(signBoard);

    const matSignDecal = makeCanvasDecal('mat_mgr_sign_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#E54B4B';
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = '#2F7AE5';
        ctx2d.fillRect(26, 26, w - 52, 54);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 30px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('PLAY SAFE', w * 0.5, 53, w - 68);
        ctx2d.fillStyle = '#2A313C';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText('HOLD HANDRAILS', w * 0.5, h * 0.58, w - 52);
        ctx2d.fillStyle = '#E54B4B';
        ctx2d.font = 'bold 22px sans-serif';
        ctx2d.fillText('WAIT FOR FULL STOP', w * 0.5, h * 0.78, w - 52);
    }, { width: 256, height: 192, roughness: 0.42, metalness: 0.02 });
    mountSurfaceDecal('mgr_safety_sign_decal', signBoard, matSignDecal, [signW * 0.88, signH * 0.86], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: signGroup
    });

    // ---- 3. Rotating Turntable Assembly (rotor_pivot) ----
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.deckBaseY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const rotorHost = makeOffsetGroup(rotorPivot, 'rotor_spin_offset', { rot: [0, 0, 0] });

    const deckGeo = makeLatheProfile([
        [0, 0],
        [L.rDeck - 0.04 * S, 0],
        [L.rDeck, L.deckThick * 0.30],
        [L.rDeck, L.deckThick * 0.76],
        [L.rDeck - 0.025 * S, L.deckThick],
        [0, L.deckThick]
    ], 32);
    const deckMesh = markNamedPart(makeMesh('mgr_turntable_deck', deckGeo, matDeck));
    rotorHost.add(deckMesh);
    deckGeo.dispose();

    const bumperGeo = new THREE.TorusGeometry(L.rDeck - 0.004 * S, 0.026 * S, 8, 32);
    bumperGeo.rotateX(Math.PI * 0.5);
    const deckBumper = makeMesh('mgr_deck_bumper', bumperGeo, matRail);
    deckBumper.position.set(0, L.deckThick * 0.55, 0);
    rotorHost.add(deckBumper);
    bumperGeo.dispose();

    // Colored pie-wedge deck sectors & radial anti-slip tread ribs
    const sectorStep = (Math.PI * 2) / L.handleCount;
    const wedgeInnerR = L.rHub + 0.04 * S;
    const wedgeOuterR = L.rDeck - 0.075 * S;
    const halfSpan = sectorStep * 0.43;
    const wedgePts = [];
    const arcSteps = 7;
    for (let k = 0; k <= arcSteps; k++) {
        const a = -halfSpan + (2 * halfSpan * k) / arcSteps;
        wedgePts.push([Math.cos(a) * wedgeOuterR, Math.sin(a) * wedgeOuterR]);
    }
    for (let k = arcSteps; k >= 0; k--) {
        const a = -halfSpan + (2 * halfSpan * k) / arcSteps;
        wedgePts.push([Math.cos(a) * wedgeInnerR, Math.sin(a) * wedgeInnerR]);
    }
    const wedgeGeo = makeBeveledExtrude(wedgePts, 0.012 * S, 0.004 * S, { axis: 'y', bevelSegments: 1 });

    const treadLen = (wedgeOuterR - wedgeInnerR) * 0.92;
    const treadGeo = makeRoundedBox(treadLen, 0.012 * S, 0.028 * S, 0.004 * S, 1, 2.5);
    const ledHousingGeo = makeRoundedBox(0.08 * S, 0.036 * S, 0.04 * S, 0.008 * S, 1, 2.5);
    const ledLensGeo = makeRoundedBox(0.056 * S, 0.020 * S, 0.016 * S, 0.005 * S, 1, 2.5);

    for (let i = 0; i < L.handleCount; i++) {
        const midAng = i * sectorStep + sectorStep * 0.5;
        const wedgeMat = i % 2 === 0 ? matWedgeA : matWedgeB;
        const wedge = makeMesh(`mgr_deck_wedge_${i + 1}`, wedgeGeo, wedgeMat);
        wedge.position.set(0, L.deckThick + 0.005 * S, 0);
        wedge.rotation.y = midAng;
        rotorHost.add(wedge);

        const seamAng = i * sectorStep;
        const rMid = (wedgeInnerR + wedgeOuterR) * 0.5;
        const tread = makeMesh(`mgr_tread_rib_${i + 1}`, treadGeo, matSteel);
        tread.position.set(Math.cos(seamAng) * rMid, L.deckThick + 0.006 * S, Math.sin(seamAng) * rMid);
        tread.rotation.y = -seamAng;
        rotorHost.add(tread);

        // Rim safety LED pod (localized emissive accent)
        const podAng = midAng;
        const podR = L.rDeck - 0.008 * S;
        const podH = makeMesh(`mgr_rim_led_housing_${i + 1}`, ledHousingGeo, matBaseSteel);
        podH.position.set(Math.cos(podAng) * podR, L.deckThick * 0.54, Math.sin(podAng) * podR);
        podH.rotation.y = -podAng + Math.PI * 0.5;
        const podL = makeMesh(`mgr_rim_led_lens_${i + 1}`, ledLensGeo, matGlow, false);
        podL.position.set(Math.cos(podAng) * (podR + 0.018 * S), L.deckThick * 0.54, Math.sin(podAng) * (podR + 0.018 * S));
        podL.rotation.y = -podAng + Math.PI * 0.5;
        rotorHost.add(podH, podL);
    }
    wedgeGeo.dispose();
    treadGeo.dispose();
    ledHousingGeo.dispose();
    ledLensGeo.dispose();

    // ---- 4. Central Mast, Flange Collar & Turning Steering Wheel ----
    const wheelLocalY = L.wheelY - L.deckBaseY;
    const mastGeo = makeLatheProfile([
        [0, 0.02 * S],
        [L.rHub, 0.02 * S],
        [L.rHub, L.deckThick + 0.025 * S],
        [L.rHub * 0.62, L.deckThick + 0.065 * S],
        [0.058 * S, L.deckThick + 0.095 * S],
        [0.052 * S, wheelLocalY - 0.04 * S],
        [0.088 * S, wheelLocalY - 0.015 * S],
        [0.088 * S, wheelLocalY + 0.032 * S],
        [0, wheelLocalY + 0.032 * S]
    ], 18);
    const centerMast = markNamedPart(makeMesh('mgr_center_mast', mastGeo, matSteel));
    rotorHost.add(centerMast);
    mastGeo.dispose();

    // Decorative flange hex bolts around base collar
    const boltGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.018 * S, 0.016 * S], [0, 0.018 * S]], 6);
    for (let b = 0; b < 6; b++) {
        const ba = (b * Math.PI * 2) / 6;
        const bolt = makeMesh(`mgr_hub_bolt_${b + 1}`, boltGeo, matRail);
        bolt.position.set(Math.cos(ba) * (L.rHub * 0.78), L.deckThick + 0.022 * S, Math.sin(ba) * (L.rHub * 0.78));
        rotorHost.add(bolt);
    }
    boltGeo.dispose();

    // Central horizontal turning wheel
    const wheelRimGeo = new THREE.TorusGeometry(L.rWheel, 0.024 * S, 10, 24);
    wheelRimGeo.rotateX(Math.PI * 0.5);
    const centerWheel = markNamedPart(makeMesh('mgr_center_wheel_rim', wheelRimGeo, matRail));
    centerWheel.position.set(0, wheelLocalY, 0);
    rotorHost.add(centerWheel);
    wheelRimGeo.dispose();

    for (let sp = 0; sp < 4; sp++) {
        const sa = (sp * Math.PI) * 0.5;
        makeStrutBetween(
            `mgr_wheel_spoke_${sp + 1}`,
            [Math.cos(sa) * 0.05 * S, wheelLocalY, Math.sin(sa) * 0.05 * S],
            [Math.cos(sa) * L.rWheel, wheelLocalY, Math.sin(sa) * L.rWheel],
            0.015 * S, matSteel, { parent: rotorHost, embed: 0.012 * S }
        );
    }

    // Center wheel medallion decal (circular, clipCircle: true)
    const capGeo = makeLatheProfile([
        [0, 0], [0.082 * S, 0], [0.082 * S, 0.022 * S], [0.072 * S, 0.028 * S], [0, 0.028 * S]
    ], 18);
    const hubCap = makeMesh('mgr_center_wheel_cap', capGeo, matWedgeB);
    hubCap.position.set(0, wheelLocalY + 0.018 * S, 0);
    rotorHost.add(hubCap);
    capGeo.dispose();

    const matMedallion = makeCanvasDecal('mat_mgr_hub_medallion', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.45;
        ctx2d.fillStyle = '#2F7AE5';
        ctx2d.beginPath(); ctx2d.arc(cx, cy, r, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.strokeStyle = '#FFD166';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.arc(cx, cy, r - 10, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.fillStyle = '#FFD166';
        ctx2d.beginPath();
        for (let p = 0; p < 10; p++) {
            const rad = p % 2 === 0 ? r * 0.58 : r * 0.26;
            const ang = (p * Math.PI) / 5 - Math.PI * 0.5;
            const px = cx + Math.cos(ang) * rad;
            const py = cy + Math.sin(ang) * rad;
            if (p === 0) ctx2d.moveTo(px, py); else ctx2d.lineTo(px, py);
        }
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.35, metalness: 0.10 });
    if (!hasCanopy) {
        mountSurfaceDecal('mgr_hub_medallion_decal', hubCap, matMedallion, [0.125 * S, 0.125 * S], {
            face: '+y', shape: 'circle', surfaceOffset: 0.004 * S, parent: rotorHost
        });
    }

    // ---- 5. Curved Safety Push Handrails (handleCount = 4..6) ----
    const railOuterR = L.rDeck - 0.10 * S;
    const railInnerR = L.rDeck * 0.34;
    const railPeakLocalY = L.railTopY - L.deckBaseY;
    const railBootGeo = makeLatheProfile([
        [0, 0], [0.044 * S, 0], [0.044 * S, 0.022 * S], [0.032 * S, 0.042 * S], [0, 0.042 * S]
    ], 10);

    const railCurveLocalPts = [
        [railOuterR, L.deckThick - 0.02 * S, 0],
        [railOuterR, L.deckThick + 0.34 * S, 0],
        [railOuterR - 0.05 * S, railPeakLocalY - 0.04 * S, 0],
        [(railOuterR + railInnerR) * 0.52, railPeakLocalY, 0],
        [railInnerR + 0.05 * S, railPeakLocalY - 0.06 * S, 0],
        [railInnerR, L.deckThick + 0.30 * S, 0],
        [railInnerR, L.deckThick - 0.02 * S, 0]
    ];
    const handrailGeo = makeTaperedTube(railCurveLocalPts, 0.022 * S, 20, 8, { capEnds: true });

    for (let i = 0; i < L.handleCount; i++) {
        const ang = i * sectorStep;
        const railNode = makeGroup(`mgr_handrail_unit_${i + 1}`);
        railNode.rotation.y = ang;
        rotorHost.add(railNode);

        const railMesh = markNamedPart(makeMesh(`mgr_handrail_arch_${i + 1}`, handrailGeo, matRail));
        const bootOut = makeMesh(`mgr_rail_boot_out_${i + 1}`, railBootGeo, matSteel);
        bootOut.position.set(railOuterR, L.deckThick - 0.004 * S, 0);
        const bootIn = makeMesh(`mgr_rail_boot_in_${i + 1}`, railBootGeo, matSteel);
        bootIn.position.set(railInnerR, L.deckThick - 0.004 * S, 0);
        railNode.add(railMesh, bootOut, bootIn);

        // Mid-height horizontal grip cross-bar for kids
        makeStrutBetween(
            `mgr_rail_crossbar_${i + 1}`,
            [railOuterR, L.deckThick + 0.30 * S, 0],
            [railInnerR, L.deckThick + 0.30 * S, 0],
            0.015 * S, matSteel, { parent: railNode, embed: 0.014 * S }
        );
    }
    handrailGeo.dispose();
    railBootGeo.dispose();

    // ---- 6. Optional Curved Playground Bench Seats (structure knob) ----
    const seatLocalY = L.seatY - L.deckBaseY;
    const seatCount = Math.floor(L.handleCount / 2);
    if (hasSeats) {
        const seatR = L.rDeck * 0.66;
        const seatW = 0.44 * S, seatD = 0.26 * S, seatH = 0.048 * S;
        const seatGeo = bakeConvexEdgeHighlight(makeRoundedBox(seatW, seatH, seatD, 0.016 * S, 2, L.smooth));
        const backGeo = bakeConvexEdgeHighlight(makeRoundedBox(seatW * 0.96, 0.14 * S, 0.036 * S, 0.012 * S, 2, L.smooth));

        for (let s = 0; s < seatCount; s++) {
            const sAng = (s * 2 + 0.5) * sectorStep;
            const seatGroup = makeGroup(`mgr_bench_unit_${s + 1}`);
            seatGroup.position.set(Math.cos(sAng) * seatR, 0, Math.sin(sAng) * seatR);
            seatGroup.rotation.y = -sAng - Math.PI * 0.5;
            rotorHost.add(seatGroup);

            const seatMesh = markNamedPart(makeMesh(`mgr_bench_seat_${s + 1}`, seatGeo, matSeat));
            seatMesh.position.set(0, seatLocalY, 0);
            seatGroup.add(seatMesh);

            const backMesh = makeMesh(`mgr_bench_back_${s + 1}`, backGeo, matSeat);
            backMesh.position.set(0, seatLocalY + 0.19 * S, -seatD * 0.46);
            backMesh.rotation.x = -0.14;
            seatGroup.add(backMesh);

            for (const sx of [-1, 1]) {
                const lx = sx * (seatW * 0.34);
                makeStrutBetween(
                    `mgr_bench_leg_${s + 1}_${sx > 0 ? 'l' : 'r'}`,
                    [lx, L.deckThick - 0.015 * S, 0],
                    [lx, seatLocalY - 0.01 * S, 0],
                    0.018 * S, matSteel, { parent: seatGroup, embed: 0.012 * S }
                );
                makeStrutBetween(
                    `mgr_bench_backstay_${s + 1}_${sx > 0 ? 'l' : 'r'}`,
                    [lx, seatLocalY, -seatD * 0.36],
                    [lx, seatLocalY + 0.20 * S, -seatD * 0.48],
                    0.013 * S, matSteel, { parent: seatGroup, embed: 0.012 * S }
                );
            }

            addSocket(`seat_point_${s + 1}`, rotorHost, [Math.cos(sAng) * seatR, seatLocalY + seatH * 0.5, Math.sin(sAng) * seatR], [0, -sAng - Math.PI * 0.5, 0], {
                accepts: ['character_rider']
            });
        }
        seatGeo.dispose();
        backGeo.dispose();
    } else {
        for (let s = 0; s < 2; s++) {
            const sAng = (s * 2 + 0.5) * sectorStep;
            const standR = L.rDeck * 0.66;
            addSocket(`seat_point_${s + 1}`, rotorHost, [Math.cos(sAng) * standR, L.deckThick, Math.sin(sAng) * standR], [0, -sAng - Math.PI * 0.5, 0], {
                accepts: ['character_rider']
            });
        }
    }

    // ---- 7. Optional Striped Playground Sun Canopy (structure knob) ----
    if (hasCanopy) {
        const canopyRimLocalY = L.canopyRimY - L.deckBaseY;
        const canopyTopLocalY = L.canopyTopY - L.deckBaseY;

        const upperMastGeo = makeLatheProfile([
            [0, wheelLocalY - 0.02 * S],
            [0.044 * S, wheelLocalY - 0.02 * S],
            [0.038 * S, canopyTopLocalY + 0.04 * S],
            [0, canopyTopLocalY + 0.04 * S]
        ], 14);
        const upperMast = markNamedPart(makeMesh('mgr_canopy_mast', upperMastGeo, matSteel));
        rotorHost.add(upperMast);
        upperMastGeo.dispose();

        const domeGeo = makeLatheProfile([
            [0, canopyTopLocalY - 0.05 * S],
            [L.rCanopy * 0.94, canopyRimLocalY],
            [L.rCanopy, canopyRimLocalY - 0.065 * S],
            [L.rCanopy - 0.022 * S, canopyRimLocalY - 0.065 * S],
            [L.rCanopy * 0.91, canopyRimLocalY + 0.02 * S],
            [0.09 * S, canopyTopLocalY],
            [0, canopyTopLocalY]
        ], L.handleCount * 4);
        const canopyDome = markNamedPart(makeMesh('mgr_canopy_dome', domeGeo, matCanopyB));
        rotorHost.add(canopyDome);
        domeGeo.dispose();

        // Alternating colored canopy stripes & underside support ribs
        const ribPts = [
            [0.05 * S, canopyTopLocalY + 0.008 * S, 0],
            [L.rCanopy * 0.48, (canopyTopLocalY + canopyRimLocalY) * 0.5 + 0.022 * S, 0],
            [L.rCanopy * 0.96, canopyRimLocalY + 0.008 * S, 0],
            [L.rCanopy * 1.005, canopyRimLocalY - 0.062 * S, 0]
        ];
        const stripeGeo = makeTaperedTube(ribPts, [0.024 * S, 0.055 * S, 0.088 * S, 0.092 * S], 12, 6, {
            profile: 'd_trim', aspect: 0.28, normalHint: [0, 1, 0], capEnds: true
        });
        for (let c = 0; c < L.handleCount; c++) {
            const cAng = c * sectorStep;
            const stripe = makeMesh(`mgr_canopy_stripe_${c + 1}`, stripeGeo, c % 2 === 0 ? matCanopyA : matWedgeB);
            stripe.rotation.y = cAng;
            rotorHost.add(stripe);

            makeStrutBetween(
                `mgr_canopy_strut_${c + 1}`,
                [0, canopyRimLocalY - 0.24 * S, 0],
                [Math.cos(cAng) * (L.rCanopy * 0.78), canopyRimLocalY + 0.04 * S, Math.sin(cAng) * (L.rCanopy * 0.78)],
                0.012 * S, matSteel, { parent: rotorHost, embed: 0.015 * S }
            );
        }
        stripeGeo.dispose();

        const finialGeo = makeLatheProfile([
            [0, 0], [0.058 * S, 0], [0.036 * S, 0.04 * S], [0.068 * S, 0.095 * S], [0.045 * S, 0.145 * S], [0, 0.165 * S]
        ], 14);
        const finial = markNamedPart(makeMesh('mgr_canopy_finial', finialGeo, matRail));
        finial.position.set(0, canopyTopLocalY - 0.008 * S, 0);
        rotorHost.add(finial);
        finialGeo.dispose();
    }

    // ---- 8. Universal Sockets & Analytical Colliders ----
    addSocket('tabletop_center', rotorHost, [0, wheelLocalY + 0.046 * S, 0], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addAutoCollider([safetyPad, bearingPedestal], { name: 'col_merry_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(rotorHost, { name: 'col_merry_rotor', type: 'box', parentNode: rotorPivot, layer: 'mechanism' });
    addAutoCollider(signGroup, { name: 'col_merry_signpost', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}