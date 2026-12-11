// Asset: headphone_wooden_stand | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Blueprint: Bentwood S-curve desktop headphone stand with recessed leather cable tray, rotary brass DAC dial, rear cable spool, and cantilevered catchall wing.

export const meta = {
    id: 'headphone_wooden_stand',
    name: 'Artisan Headphone Wooden Stand',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'desk_organizer', 'headphone_holder'],
    sceneTags: ['headphone', 'stand', 'wood', 'artisan', 'desk', 'audio', 'ecommerce', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'american_walnut', options: ['american_walnut', 'nordic_oak', 'ebony_brass'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        standHeight: { type: 'number', group: 'proportion', default: 1.02, min: 0.86, max: 1.18, step: 0.04 },
        hasCableHook: { type: 'boolean', group: 'structure', default: true },
        hasSideTray: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'American Walnut Studio',
            values: { colorway: 'american_walnut', accentColor: '', standHeight: 1.02, hasCableHook: true, hasSideTray: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Nordic Oak',
            values: { colorway: 'nordic_oak', accentColor: '', standHeight: 0.86, hasCableHook: false, hasSideTray: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Ebony Brass',
            values: { colorway: 'ebony_brass', accentColor: '', standHeight: 1.18, hasCableHook: true, hasSideTray: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Desk Amber Glow',
            values: { colorway: 'american_walnut', accentColor: '#FF9E2C', standHeight: 1.02, hasCableHook: true, hasSideTray: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Nordic Wing Catchall',
            values: { colorway: 'nordic_oak', accentColor: '#00E5FF', standHeight: 1.06, hasCableHook: false, hasSideTray: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['studio_over_ear_headphones', 'tube_headphone_amplifier', 'wooden_desk_organizer_tray', 'braided_audio_dac_dock'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeTaperedTube, makeLatheProfile,
        makeStrutBetween, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['american_walnut', 'nordic_oak', 'ebony_brass'], 'american_walnut');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const standHeight = clamp(options.standHeight, 0.86, 1.18, 1.02);
    const hasCableHook = options.hasCableHook !== undefined ? Boolean(options.hasCableHook) : true;
    const hasSideTray = options.hasSideTray !== undefined ? Boolean(options.hasSideTray) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, standHeight, hasCableHook, hasSideTray, nightMode, scale: S });

    const PALETTES = {
        american_walnut: { wood: '#8B5A34', woodDark: '#5A361C', leather: '#4B2E1E', brass: '#D4A24C', rubber: '#282C34', glow: '#FF9E2C' },
        nordic_oak: { wood: '#C8A276', woodDark: '#8F6B46', leather: '#6C4A32', brass: '#C99F52', rubber: '#323741', glow: '#FFAD42' },
        ebony_brass: { wood: '#3A322E', woodDark: '#231E1C', leather: '#2C2422', brass: '#E0B25B', rubber: '#1B1E24', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.american_walnut;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });
    const smooth = clamp(roleProfile.smoothness, 2.2, 2.55, 2.35);

    const footH = 0.024 * S;
    const baseH = 0.088 * S;
    const baseY = footH - 0.008 * S + baseH * 0.5;
    const baseTopY = baseY + baseH * 0.5;
    const deckH = 0.036 * S;
    const deckY = baseTopY - 0.008 * S + deckH * 0.5;
    const deckTopY = deckY + deckH * 0.5;
    const totalH = standHeight * S;
    const cradleY = totalH - 0.055 * S;

    const L = strictLayout({
        S,
        footH,
        rFoot: 0.044 * S,
        baseW: 0.66 * S,
        baseH,
        baseD: 0.52 * S,
        baseY,
        baseTopY,
        deckW: 0.58 * S,
        deckH,
        deckD: 0.44 * S,
        deckY,
        deckTopY,
        trayW: 0.34 * S,
        trayH: 0.030 * S,
        trayD: 0.16 * S,
        trayZ: 0.115 * S,
        trayFloorY: deckTopY + 0.006 * S,
        stemW: 0.135 * S,
        stemThick: 0.056 * S,
        stemBaseZ: -0.095 * S,
        cradleY,
        cradleZ: 0.025 * S,
        cradleHalfW: 0.205 * S,
        cradleTopY: cradleY + 0.052 * S,
        rDial: 0.042 * S,
        rBolt: 0.011 * S,
        rSpool: 0.046 * S,
        rCable: 0.010 * S
    });

    const matWood = makeMat('mat_stand_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.70, metalness: 0.03, microKind: 'wood', aoMode: 'warm'
    });
    const matWoodDark = makeMat('mat_stand_wood_dark', 'secondary_trim', {
        color: pal.woodDark, roughness: 0.64, metalness: 0.04, microKind: 'wood', aoMode: 'warm'
    });
    const matLeather = makeMat('mat_stand_leather', 'cloth_accent', {
        color: pal.leather, roughness: 0.78, metalness: 0.02, microKind: 'leather', aoMode: 'warm'
    });
    const matBrass = makeMat('mat_stand_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
    });
    const matRubber = makeMat('mat_stand_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_stand_acrylic', 'glass_clear', {
        color: '#E8F4FA', roughness: 0.12, metalness: 0.08, transparent: true, opacity: 0.44, depthWrite: false
    });
    const matGlow = makeMat('mat_stand_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.american_walnut;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.wood);
        if (matByName.mat_stand_wood_dark) matByName.mat_stand_wood_dark.color.set(p.woodDark);
        if (matByName.mat_stand_leather) matByName.mat_stand_leather.color.set(p.leather);
        if (matByName.mat_stand_brass) matByName.mat_stand_brass.color.set(p.brass);
        if (matByName.mat_stand_rubber) matByName.mat_stand_rubber.color.set(p.rubber);
        if (matByName.mat_stand_glow) {
            matByName.mat_stand_glow.color.set(g);
            setDayEmissive(matByName.mat_stand_glow, g, 0.22);
            setNightEmissive(matByName.mat_stand_glow, g, 1.45);
        }
    });

    // 1. Stepped Walnut Plinth Base + Non-Slip Brass-Collared Feet
    const plinthBase = markNamedPart(makeMesh(
        'stand_plinth_base',
        makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.026 * S, 3, smooth, { taper: 0.96, taperAnchor: 'bottom' }),
        matWood
    ));
    plinthBase.position.set(0, L.baseY, 0);
    animGroup.add(plinthBase);

    const plinthDeck = markNamedPart(makeMesh(
        'stand_plinth_deck',
        makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.016 * S, 3, smooth),
        matWoodDark
    ));
    plinthDeck.position.set(0, L.deckY, 0);
    animGroup.add(plinthDeck);

    const glowStrip = makeMesh(
        'stand_ambient_led_strip',
        makeRoundedBox(L.deckW + 0.012 * S, 0.010 * S, L.deckD + 0.012 * S, 0.005 * S, 2, 2.5),
        matGlow,
        false
    );
    glowStrip.position.set(0, L.baseTopY + 0.002 * S, 0);
    animGroup.add(glowStrip);

    const footRubberGeo = makeLatheProfile([
        [0, 0], [L.rFoot * 0.88, 0], [L.rFoot, L.footH * 0.35], [L.rFoot * 0.94, L.footH], [0, L.footH]
    ], 14);
    const footRingGeo = makeLatheProfile([
        [0, 0], [L.rFoot * 1.06, 0], [L.rFoot * 1.06, L.footH * 0.42], [0, L.footH * 0.42]
    ], 14);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const fx = sx * (L.baseW * 0.37);
            const fz = sz * (L.baseD * 0.35);
            const foot = makeMesh(`stand_foot_rubber_${tag}`, footRubberGeo, matRubber);
            foot.position.set(fx, 0, fz);
            const ring = makeMesh(`stand_foot_collar_${tag}`, footRingGeo, matBrass);
            ring.position.set(fx, L.footH * 0.48, fz);
            animGroup.add(foot, ring);
        }
    }
    footRubberGeo.dispose();
    footRingGeo.dispose();

    // 2. Front Recessed Leather Catchall Tray + Brass Brand Plaque
    const cableTray = markNamedPart(makeMesh(
        'stand_cable_tray',
        makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.022 * S, 0.018 * S, 0.006 * S, { upAxis: '+y' }),
        matWood
    ));
    cableTray.position.set(-0.06 * S, L.deckTopY + L.trayH * 0.5 - 0.008 * S, L.trayZ);
    const trayLeather = makeMesh(
        'stand_cable_tray_leather',
        makeRoundedBox(L.trayW - 0.052 * S, 0.008 * S, L.trayD - 0.052 * S, 0.003 * S, 2, 2.4),
        matLeather
    );
    trayLeather.position.set(-0.06 * S, L.trayFloorY, L.trayZ);
    animGroup.add(cableTray, trayLeather);

    const plaqueHousing = markNamedPart(makeMesh(
        'stand_brand_plaque_bezel',
        bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.054 * S, 0.024 * S, 0.008 * S, 2, 2.5)),
        matBrass
    ));
    mountOnBounds(plaqueHousing, plinthBase, '+z', 0.009 * S, [0, 0, 0], animGroup);
    const matPlaque = makeCanvasDecal('mat_stand_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1B1613';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = '#F7EFE2';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('ATELIER AUDIO', w * 0.5, h * 0.44, w - 72);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = '600 22px sans-serif';
        ctx2d.fillText('BENTWOOD SERIES 01', w * 0.5, h * 0.74, w - 84);
    }, {
        width: 512, height: 144,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    mountSurfaceDecal('stand_brand_plaque_face', plaqueHousing, matPlaque, [0.205 * S, 0.040 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 3. Rotary Brass Acoustic DAC Volume Dial (`core_pivot`)
    const dialX = 0.195 * S;
    const dialZ = L.trayZ;
    const dialBezel = makeMesh(
        'stand_dac_bezel',
        makeLatheProfile([[0, 0], [L.rDial * 1.18, 0], [L.rDial * 1.14, 0.016 * S], [L.rDial * 0.92, 0.022 * S], [0, 0.022 * S]], 18),
        matRubber
    );
    dialBezel.position.set(dialX, L.deckTopY - 0.005 * S, dialZ);
    const dialGlowRing = makeMesh(
        'stand_dac_glow_ring',
        new THREE.TorusGeometry(L.rDial * 1.04, 0.0055 * S, 8, 22),
        matGlow,
        false
    );
    dialGlowRing.rotation.x = Math.PI * 0.5;
    dialGlowRing.position.set(dialX, L.deckTopY + 0.014 * S, dialZ);
    const dialLens = makeMesh(
        'stand_dac_acrylic_ring',
        new THREE.TorusGeometry(L.rDial * 1.04, 0.0085 * S, 8, 22),
        matGlass,
        false
    );
    dialLens.rotation.x = Math.PI * 0.5;
    dialLens.position.set(dialX, L.deckTopY + 0.015 * S, dialZ);
    animGroup.add(dialBezel, dialGlowRing, dialLens);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [dialX, L.deckTopY + 0.018 * S, dialZ], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 8, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const dialKnob = makeMesh(
        'stand_dac_knob',
        bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rDial * 0.88, 0], [L.rDial * 0.90, 0.034 * S], [L.rDial * 0.82, 0.042 * S], [0, 0.042 * S]
        ], 18)),
        matBrass
    );
    const dialPip = makeMesh(
        'stand_dac_indicator_pip',
        makeRoundedBox(0.007 * S, 0.006 * S, 0.018 * S, 0.002 * S, 2, 2.4),
        matGlow,
        false
    );
    dialPip.position.set(0, 0.042 * S, L.rDial * 0.45);
    corePivot.add(dialKnob, dialPip);

    // 4. Sculpted Bentwood S-Curve Column + Center Lamination Rib + Brass Anchor Collar
    const stemFootY = L.deckTopY - 0.018 * S;
    const stemSpanY = L.cradleY - stemFootY;
    const frontPts = [];
    const backPts = [];
    const steps = 14;
    for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const y = stemFootY + t * stemSpanY;
        const sCurve = -0.075 * S * Math.sin(t * Math.PI) + (L.cradleZ - L.stemBaseZ) * (t * t * (3 - 2 * t));
        const zMid = L.stemBaseZ + sCurve;
        const halfT = L.stemThick * (0.58 - 0.16 * Math.sin(t * Math.PI * 0.85));
        frontPts.push([zMid + halfT, y]);
        backPts.push([zMid - halfT, y]);
    }
    const spinePts2D = [...frontPts, ...backPts.reverse()];
    const bentwoodSpine = markNamedPart(makeMesh(
        'stand_bentwood_column',
        makeBeveledExtrude(spinePts2D, L.stemW, 0.014 * S, { axis: 'x', bevelSegments: 3, cornerRadius: 0.010 * S }),
        matWood
    ));
    animGroup.add(bentwoodSpine);

    const inlayFront = [];
    const inlayBack = [];
    for (let i = 1; i < steps; i++) {
        const t = i / steps;
        const y = stemFootY + t * stemSpanY;
        const sCurve = -0.075 * S * Math.sin(t * Math.PI) + (L.cradleZ - L.stemBaseZ) * (t * t * (3 - 2 * t));
        const zMid = L.stemBaseZ + sCurve;
        const halfT = L.stemThick * (0.58 - 0.16 * Math.sin(t * Math.PI * 0.85)) + 0.005 * S;
        inlayFront.push([zMid + halfT, y]);
        inlayBack.push([zMid - halfT, y]);
    }
    const inlayPts2D = [...inlayFront, ...inlayBack.reverse()];
    const centerInlay = makeMesh(
        'stand_veneer_inlay_rib',
        makeBeveledExtrude(inlayPts2D, L.stemW * 0.24, 0.005 * S, { axis: 'x', bevelSegments: 2, cornerRadius: 0.004 * S }),
        matWoodDark
    );
    animGroup.add(centerInlay);

    const flangeW = L.stemW + 0.075 * S;
    const flangeD = L.stemThick + 0.075 * S;
    const stemFlange = markNamedPart(makeMesh(
        'stand_stem_brass_flange',
        bakeConvexEdgeHighlight(makeRoundedBox(flangeW, 0.026 * S, flangeD, 0.008 * S, 2, 2.5)),
        matBrass
    ));
    stemFlange.position.set(0, L.deckTopY + 0.008 * S, L.stemBaseZ);
    animGroup.add(stemFlange);

    const boltGeo = makeLatheProfile([[0, 0], [L.rBolt, 0], [L.rBolt, 0.007 * S], [L.rBolt * 0.65, 0.012 * S], [0, 0.012 * S]], 8);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`stand_flange_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
            bolt.position.set(sx * (flangeW * 0.36), L.deckTopY + 0.018 * S, L.stemBaseZ + sz * (flangeD * 0.34));
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    const rearPlateY = stemFootY + stemSpanY * 0.36;
    const rearPlateZ = L.stemBaseZ - 0.075 * S * Math.sin(0.36 * Math.PI) + (L.cradleZ - L.stemBaseZ) * (0.36 * 0.36 * (3 - 0.72)) - L.stemThick * 0.48;
    const rearBadge = makeMesh(
        'stand_rear_serial_plate',
        makeRecessedPanel(L.stemW * 0.68, 0.11 * S, 0.016 * S, 0.012 * S, 0.007 * S, 0.004 * S),
        matBrass
    );
    rearBadge.rotation.y = Math.PI;
    rearBadge.position.set(0, rearPlateY, rearPlateZ - 0.004 * S);
    animGroup.add(rearBadge);

    // 5. Top Sculpted Wooden Headphone Cradle + Stitched Leather Cushion + Brass End-Caps
    const cradlePts = [];
    const leatherPts = [];
    const cradleSegs = 12;
    for (let i = 0; i <= cradleSegs; i++) {
        const u = (i / cradleSegs) * 2 - 1;
        const x = u * L.cradleHalfW;
        const dropY = 0.056 * S * (u * u);
        cradlePts.push([x, L.cradleY - dropY, L.cradleZ]);
        if (i >= 1 && i <= cradleSegs - 1) {
            leatherPts.push([x, L.cradleY - dropY + 0.018 * S, L.cradleZ]);
        }
    }
    const cradleWood = markNamedPart(makeMesh(
        'stand_headphone_cradle',
        makeTaperedTube(cradlePts, 0.024 * S, 18, 12, { profile: 'strap', widthHint: [0, 0, 1], aspect: 2.8, capEnds: true }),
        matWood
    ));
    const cradleLeather = markNamedPart(makeMesh(
        'stand_cradle_leather_pad',
        makeTaperedTube(leatherPts, 0.016 * S, 16, 10, { profile: 'strap', widthHint: [0, 0, 1], aspect: 3.1, capEnds: true }),
        matLeather
    ));
    animGroup.add(cradleWood, cradleLeather);

    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.044 * S, 0.142 * S, 0.008 * S, 2, 2.5));
    const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
    for (const sx of [-1, 1]) {
        const side = sx > 0 ? 'l' : 'r';
        const capX = sx * (L.cradleHalfW + 0.004 * S);
        const capY = L.cradleY - 0.056 * S;
        const cap = makeMesh(`stand_cradle_cap_${side}`, capGeo, matBrass);
        cap.position.set(capX, capY, L.cradleZ);
        cap.rotation.z = -sx * 0.42;
        animGroup.add(cap);
        for (const sz of [-1, 1]) {
            const riv = makeMesh(`stand_cradle_rivet_${side}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
            riv.position.set(capX + sx * 0.011 * S, capY - 0.004 * S, L.cradleZ + sz * 0.042 * S);
            animGroup.add(riv);
        }
    }
    capGeo.dispose();
    rivetGeo.dispose();

    const neckCollar = makeMesh(
        'stand_cradle_brass_collar',
        bakeConvexEdgeHighlight(makeRoundedBox(L.stemW + 0.016 * S, 0.024 * S, L.stemThick + 0.018 * S, 0.006 * S, 2, 2.5)),
        matBrass
    );
    neckCollar.position.set(0, L.cradleY - 0.026 * S, L.cradleZ);
    animGroup.add(neckCollar);

    // 6. Optional Rear Machined Brass Cable Spool & Coiled Braided Cable (`hasCableHook`)
    if (hasCableHook) {
        const hookT = 0.66;
        const hookY = stemFootY + hookT * stemSpanY;
        const hookZ = L.stemBaseZ - 0.075 * S * Math.sin(hookT * Math.PI) + (L.cradleZ - L.stemBaseZ) * (hookT * hookT * (3 - 2 * hookT)) - L.stemThick * 0.44;
        const hookBoss = markNamedPart(makeMesh(
            'stand_cable_hook_boss',
            makeRoundedBox(0.078 * S, 0.078 * S, 0.022 * S, 0.009 * S, 2, 2.5),
            matBrass
        ));
        hookBoss.position.set(0, hookY, hookZ - 0.006 * S);
        const hookArm = makeStrutBetween(
            'stand_cable_hook_arm',
            [0, hookY, hookZ + 0.004 * S],
            [0, hookY, hookZ - 0.072 * S],
            [0.014 * S, 0.012 * S],
            matBrass,
            { embed: 0.008 * S, radialSeg: 10 }
        );
        const hookFlange = makeMesh(
            'stand_cable_hook_flange',
            makeLatheProfile([[0, 0], [L.rSpool, 0], [L.rSpool, 0.012 * S], [L.rSpool * 0.85, 0.016 * S], [0, 0.016 * S]], 16),
            matBrass
        );
        hookFlange.rotation.x = -Math.PI * 0.5;
        hookFlange.position.set(0, hookY, hookZ - 0.068 * S);

        const coilPts = [];
        for (let i = 0; i <= 18; i++) {
            const ang = (i / 18) * Math.PI * 2;
            const rCoil = L.rSpool * 0.56;
            coilPts.push([Math.cos(ang) * rCoil, hookY - 0.028 * S + Math.sin(ang) * rCoil * 1.15, hookZ - 0.044 * S]);
        }
        const cableCoil = makeMesh(
            'stand_braided_cable_coil',
            makeTaperedTube(coilPts, L.rCable, 24, 8, { closed: true }),
            matRubber
        );
        animGroup.add(hookBoss, hookArm, hookFlange, cableCoil);
    }

    // 7. Optional Asymmetric Cantilevered Wood & Brass Catchall Wing Tray (`hasSideTray`)
    if (hasSideTray) {
        const wingW = 0.22 * S;
        const wingH = 0.038 * S;
        const wingD = 0.24 * S;
        const wingX = -(L.baseW * 0.5 + wingW * 0.44);
        const wingY = L.baseY + 0.018 * S;
        const wingZ = 0.03 * S;

        const wingBridge = makeMesh(
            'stand_side_tray_bridge',
            bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.022 * S, 0.14 * S, 0.006 * S, 2, 2.5)),
            matBrass
        );
        wingBridge.position.set(-(L.baseW * 0.5 + 0.01 * S), wingY - 0.004 * S, wingZ);

        const wingDish = markNamedPart(makeMesh(
            'stand_side_catchall_tray',
            makeRecessedPanel(wingW, wingH, wingD, 0.018 * S, 0.020 * S, 0.007 * S, { upAxis: '+y' }),
            matWood
        ));
        wingDish.position.set(wingX, wingY, wingZ);

        const wingLeather = makeMesh(
            'stand_side_tray_leather',
            makeRoundedBox(wingW - 0.044 * S, 0.007 * S, wingD - 0.044 * S, 0.003 * S, 2, 2.4),
            matLeather
        );
        wingLeather.position.set(wingX, wingY - 0.001 * S, wingZ);

        const wingFoot = makeMesh(
            'stand_side_tray_foot',
            makeLatheProfile([[0, 0], [L.rFoot * 0.72, 0], [L.rFoot * 0.78, wingY - wingH * 0.42], [0, wingY - wingH * 0.42]], 12),
            matBrass
        );
        wingFoot.position.set(wingX - wingW * 0.18, 0, wingZ);
        animGroup.add(wingBridge, wingDish, wingLeather, wingFoot);
    }

    // 8. Standard Showcase & Functional Sockets + Analytical Colliders
    addSocket('label_anchor', animGroup, [0, L.cradleTopY + 0.14 * S, L.cradleZ], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('top_stack', animGroup, [0, L.cradleTopY, L.cradleZ], [0, 0, 0], { accepts: ['prop_small', 'helmet', 'hat'] });
    addSocket('slot_1', animGroup, [-0.06 * S, L.trayFloorY + 0.006 * S, L.trayZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider([plinthBase, plinthDeck, plaqueHousing], { name: 'col_stand_plinth', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider([bentwoodSpine, cradleWood, cradleLeather], { name: 'col_stand_column', type: 'box', parentNode: animGroup, layer: 'prop' });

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