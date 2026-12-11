// Asset: modular_glass_roof | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit (2.0m x 2.0m Pitched Atrium Skylight Roof Bay) | Rig: hinge_mechanism
// Features: Seamless 2m tiling curb, steel-and-glass gable frame, hinged skylight vent, interior tie-rod truss, solar louvers.

export const meta = {
    id: 'modular_glass_roof',
    name: 'Modular Glass Roof',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_skylight', 'tiling_roof'],
    sceneTags: ['roof', 'glass', 'skylight', 'atrium', 'modular', 'architecture', 'modern'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 34, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'atrium_slate', options: ['atrium_slate', 'conservatory_brass', 'solar_arctic'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        roofPitch: { type: 'number', group: 'proportion', default: 0.45, min: 0.25, max: 0.65, step: 0.1 },
        mullionDensity: { type: 'select', group: 'structure', default: 'standard', options: ['standard', 'dense'] },
        hasSolarLouvers: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Atrium Slate Skylight', values: { colorway: 'atrium_slate', accentColor: '', roofPitch: 0.45, mullionDensity: 'standard', hasSolarLouvers: true, openAmount: 0.0, nightMode: false } },
        compact_min: { label: 'Low Arctic Glass Bay', values: { colorway: 'solar_arctic', accentColor: '', roofPitch: 0.25, mullionDensity: 'standard', hasSolarLouvers: false, openAmount: 0.0, nightMode: false } },
        grand_max: { label: 'Steep Conservatory Open', values: { colorway: 'conservatory_brass', accentColor: '', roofPitch: 0.65, mullionDensity: 'dense', hasSolarLouvers: true, openAmount: 0.8, nightMode: false } },
        night_or_state: { label: 'Lit Atrium Night Vent', values: { colorway: 'atrium_slate', accentColor: '#00E5FF', roofPitch: 0.45, mullionDensity: 'dense', hasSolarLouvers: true, openAmount: 0.4, nightMode: true } },
        alt_silhouette: { label: 'Brass Lattice Skylight', values: { colorway: 'conservatory_brass', accentColor: '#FF9E2C', roofPitch: 0.55, mullionDensity: 'dense', hasSolarLouvers: false, openAmount: 0.6, nightMode: false } }
    },
    relatedAssets: ['modular_glass_wall', 'modular_atrium_column', 'modular_skywalk_floor', 'modular_conservatory_door'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['atrium_slate', 'conservatory_brass', 'solar_arctic'], 'atrium_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const roofPitch = clamp(options.roofPitch, 0.25, 0.65, 0.45);
    const mullionDensity = pick(options.mullionDensity, ['standard', 'dense'], 'standard');
    const hasSolarLouvers = options.hasSolarLouvers !== undefined ? Boolean(options.hasSolarLouvers) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, roofPitch, mullionDensity, hasSolarLouvers, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        atrium_slate: {
            frame: '#3A434F', curb: '#7A828E', trim: '#2A3038',
            hardware: '#B8C4D0', glass: '#8FD3F4', led: '#00E5FF'
        },
        conservatory_brass: {
            frame: '#2D4A3E', curb: '#8E887B', trim: '#22352D',
            hardware: '#D4A24C', glass: '#A7E3D8', led: '#FF9E2C'
        },
        solar_arctic: {
            frame: '#D6DDE6', curb: '#8B95A3', trim: '#525B68',
            hardware: '#9AA8B8', glass: '#7BC8F6', led: '#38BDF8'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.atrium_slate;
    const ledHex = resolveHex(accentColor, pal.led);

    const tileW = 2.0;
    const tileD = 2.0;
    const curbH = 0.22;
    const curbW = 0.14;
    const ridgeY = curbH + roofPitch;
    const eaveZ = tileD * 0.5 - curbW * 0.5;
    const slopeLen = Math.hypot(eaveZ, roofPitch);
    const slopeAngle = Math.atan2(roofPitch, eaveZ);

    const L = strictLayout({
        tileW,
        tileD,
        curbH,
        curbW,
        roofPitch,
        ridgeY,
        totalH: ridgeY + 0.09,
        eaveZ,
        slopeLen,
        slopeAngle,
        centerBayHalfW: 0.36,
        outerRafterX: 0.92,
        rafterW: 0.068,
        rafterH: 0.072,
        rBolt: 0.014,
        rRod: 0.012,
        rHinge: 0.016,
        isDense: mullionDensity === 'dense',
        hasSolarLouvers
    });

    const matFrame = makeMat('mat_roof_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.44, metalness: 0.28, hdrMetalness: 0.54,
        aoYRange: [0, L.totalH], microTexture: true, microKind: 'panel_lines'
    });
    const matCurb = makeMat('mat_roof_curb', 'stone_mineral', {
        color: pal.curb, roughness: 0.88, metalness: 0.02,
        aoYRange: [0, L.totalH], microTexture: true, microKind: 'stone'
    });
    const matTrim = makeMat('mat_roof_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.58, metalness: 0.22, hdrMetalness: 0.45,
        aoYRange: [0, L.totalH]
    });
    const matHardware = makeMat('mat_roof_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlass = makeMat('mat_roof_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.18,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matLed = makeMat('mat_roof_led', 'emissive_core', {
        color: ledHex, roughness: 0.14, metalness: 0.05,
        emissive: ledHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: ledHex, dayEmissiveIntensity: 0.25,
        nightEmissive: ledHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matSpecPlate = makeCanvasDecal('mat_roof_plate', (ctx, w, h) => {
        ctx.fillStyle = '#242A33';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#B8C4D0';
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#E8EEF5';
        ctx.font = 'bold 30px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ATRIUM GR-02', w * 0.5, h * 0.38, w - 36);
        ctx.fillStyle = '#8FD3F4';
        ctx.font = 'bold 18px sans-serif';
        ctx.fillText('2.0M MODULAR BAY', w * 0.5, h * 0.70, w - 36);
    }, { width: 256, height: 128, roughness: 0.42, metalness: 0.25, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.atrium_slate;
        const lHex = rHex(applied.accentColor, p.led);
        if (matByName.mat_roof_frame) matByName.mat_roof_frame.color.set(p.frame);
        if (matByName.mat_roof_curb) matByName.mat_roof_curb.color.set(p.curb);
        if (matByName.mat_roof_trim) matByName.mat_roof_trim.color.set(p.trim);
        if (matByName.mat_roof_hardware) matByName.mat_roof_hardware.color.set(p.hardware);
        if (matByName.mat_roof_glass) matByName.mat_roof_glass.color.set(p.glass);
        if (matByName.mat_roof_led) {
            matByName.mat_roof_led.color.set(lHex);
            setDayEmissive(matByName.mat_roof_led, lHex, 0.25);
            setNightEmissive(matByName.mat_roof_led, lHex, 1.55);
        }
    });

    const smoothVal = roleProfile.smoothness || 2.4;

    // 1. Perimeter 2.000m x 2.000m Hollow Curb & Gutter Frame (flat mating faces at x=±1, z=±1)
    const fbCurbGeo = makeRoundedBox(L.tileW, L.curbH, L.curbW, 0.012, { segments: 1, smoothness: smoothVal, flatAxes: ['x', 'z'] });
    const lrCurbGeo = makeRoundedBox(L.curbW, L.curbH, L.tileD - L.curbW * 2.0, 0.012, { segments: 1, smoothness: smoothVal, flatAxes: ['x', 'z'] });

    const curbFront = markNamedPart(makeMesh('curb_beam_f', fbCurbGeo, matCurb));
    curbFront.position.set(0, L.curbH * 0.5, L.tileD * 0.5 - L.curbW * 0.5);
    const curbBack = markNamedPart(makeMesh('curb_beam_b', fbCurbGeo, matCurb));
    curbBack.position.set(0, L.curbH * 0.5, -(L.tileD * 0.5 - L.curbW * 0.5));
    const curbLeft = markNamedPart(makeMesh('curb_beam_l', lrCurbGeo, matCurb));
    curbLeft.position.set(L.tileW * 0.5 - L.curbW * 0.5, L.curbH * 0.5, 0);
    const curbRight = markNamedPart(makeMesh('curb_beam_r', lrCurbGeo, matCurb));
    curbRight.position.set(-(L.tileW * 0.5 - L.curbW * 0.5), L.curbH * 0.5, 0);
    animGroup.add(curbFront, curbBack, curbLeft, curbRight);
    fbCurbGeo.dispose();
    lrCurbGeo.dispose();

    // Spec plate decal on front curb fascia
    mountSurfaceDecal('roof_spec_plate', curbFront, matSpecPlate, [0.34, 0.14], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [-0.62, 0]
    });

    // Upper steel eave fascia trim & inner gutter channel (strictly inset inside |x|,|z| <= 0.992)
    const eaveFasciaFBGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tileW - 0.016, 0.048, L.curbW + 0.012, 0.008, 1, 2.5));
    const eaveFasciaLRGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.curbW + 0.012, 0.048, L.tileD - L.curbW * 2.0 - 0.024, 0.008, 1, 2.5));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'f' : 'b';
        const fTrim = makeMesh(`eave_fascia_${tag}`, eaveFasciaFBGeo, matFrame);
        fTrim.position.set(0, L.curbH + 0.016, sgn * (L.tileD * 0.5 - L.curbW * 0.5 - 0.004));
        animGroup.add(fTrim);

        const sTag = sgn > 0 ? 'l' : 'r';
        const sTrim = makeMesh(`eave_fascia_${sTag}`, eaveFasciaLRGeo, matFrame);
        sTrim.position.set(sgn * (L.tileW * 0.5 - L.curbW * 0.5 - 0.004), L.curbH + 0.016, 0);
        animGroup.add(sTrim);
    }
    eaveFasciaFBGeo.dispose();
    eaveFasciaLRGeo.dispose();

    // Corner structural gusset shoes + 1.5x hex rivets (strictly <= 0.992)
    const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.068, 0.18, 0.012, 1, 2.5));
    const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.018, 6);
    const cornerCoords = [
        ['fl', 1, 1], ['fr', -1, 1], ['bl', 1, -1], ['br', -1, -1]
    ];
    for (const [cTag, sx, sz] of cornerCoords) {
        const cx = sx * (L.tileW * 0.5 - 0.10);
        const cz = sz * (L.tileD * 0.5 - 0.10);
        const shoe = markNamedPart(makeMesh(`corner_shoe_${cTag}`, shoeGeo, matTrim));
        shoe.position.set(cx, L.curbH + 0.036, cz);
        animGroup.add(shoe);

        const bolt1 = makeMesh(`corner_bolt_${cTag}_1`, boltGeo, matHardware);
        bolt1.position.set(cx - sx * 0.045, L.curbH + 0.074, cz);
        const bolt2 = makeMesh(`corner_bolt_${cTag}_2`, boltGeo, matHardware);
        bolt2.position.set(cx, L.curbH + 0.074, cz - sz * 0.045);
        animGroup.add(bolt1, bolt2);
    }
    shoeGeo.dispose();
    boltGeo.dispose();

    // 2. Central Ridge Beam & Decorative Crest Cap
    const ridgeBeam = markNamedPart(makeMesh(
        'ridge_beam',
        makeRoundedBox(L.tileW, 0.084, 0.11, 0.012, { segments: 2, smoothness: smoothVal, flatAxes: ['x'] }),
        matFrame
    ));
    ridgeBeam.position.set(0, L.ridgeY, 0);
    animGroup.add(ridgeBeam);

    const crestShape = [[-0.062, 0.0], [0.062, 0.0], [0.036, 0.044], [-0.036, 0.044]];
    const ridgeCapGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crestShape, L.tileW - 0.016, 0.008, { axis: 'x', cornerRadius: 0.006 }));
    const ridgeCap = markNamedPart(makeMesh('ridge_crest_cap', ridgeCapGeo, matHardware));
    ridgeCap.position.set(0, L.ridgeY + 0.042, 0);
    animGroup.add(ridgeCap);
    ridgeCapGeo.dispose();

    // 3. Sloped Rafters, Gable End Mullions & Purlins
    const rafterXList = [-L.outerRafterX, -L.centerBayHalfW, L.centerBayHalfW, L.outerRafterX];
    const rafterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rafterW, L.rafterH, L.slopeLen - 0.04, 0.010, 1, 2.5));
    for (const sideZ of [1, -1]) {
        const zTag = sideZ > 0 ? 'f' : 'b';
        const midZ = sideZ * L.eaveZ * 0.5;
        const midY = L.curbH + L.roofPitch * 0.5 + 0.018;
        const pitchRot = sideZ * L.slopeAngle;

        for (let i = 0; i < rafterXList.length; i++) {
            const rx = rafterXList[i];
            const rafter = makeMesh(`rafter_${zTag}_${i + 1}`, rafterGeo, matFrame);
            rafter.position.set(rx, midY, midZ);
            rafter.rotation.x = pitchRot;
            animGroup.add(rafter);
        }

        // Outer bay mid-purlins (trimmed cleanly between rafters so zero Z-fighting)
        const outerBaySpan = (L.outerRafterX - L.centerBayHalfW) - L.rafterW - 0.006;
        const outerBayMidX = (L.outerRafterX + L.centerBayHalfW) * 0.5;
        const purlinFracs = L.isDense ? [0.33, 0.67] : [0.5];
        const outerPurlinGeo = makeRoundedBox(outerBaySpan, 0.042, 0.044, 0.008, 1, 2.5);
        const centerPurlinGeo = makeRoundedBox(L.centerBayHalfW * 2.0 - L.rafterW - 0.006, 0.042, 0.044, 0.008, 1, 2.5);

        for (let pIdx = 0; pIdx < purlinFracs.length; pIdx++) {
            const frac = purlinFracs[pIdx];
            const pz = sideZ * L.eaveZ * frac;
            const py = L.ridgeY - L.roofPitch * frac + 0.012;
            for (const sx of [-1, 1]) {
                const sTag = sx > 0 ? 'l' : 'r';
                const purlin = makeMesh(`purlin_${zTag}_${sTag}_${pIdx + 1}`, outerPurlinGeo, matTrim);
                purlin.position.set(sx * outerBayMidX, py, pz);
                purlin.rotation.x = pitchRot;
                animGroup.add(purlin);
            }
            if (sideZ < 0) {
                const cPurlin = makeMesh(`purlin_b_c_${pIdx + 1}`, centerPurlinGeo, matTrim);
                cPurlin.position.set(0, py, pz);
                cPurlin.rotation.x = pitchRot;
                animGroup.add(cPurlin);
            }
        }
        outerPurlinGeo.dispose();
        centerPurlinGeo.dispose();

        // Dense mode secondary longitudinal mullions in outer bays
        if (L.isDense) {
            const subMullionGeo = makeRoundedBox(0.034, 0.044, L.slopeLen - 0.08, 0.006, 1, 2.5);
            for (const sx of [-1, 1]) {
                const sTag = sx > 0 ? 'l' : 'r';
                const subM = makeMesh(`sub_mullion_${zTag}_${sTag}`, subMullionGeo, matTrim);
                subM.position.set(sx * outerBayMidX, midY + 0.004, midZ);
                subM.rotation.x = pitchRot;
                animGroup.add(subM);
            }
            subMullionGeo.dispose();
        }
    }
    rafterGeo.dispose();

    // 4. Fixed Glazing Panels (seated cleanly inside rafter rebates)
    const outerGlassW = (L.outerRafterX - L.centerBayHalfW) - L.rafterW * 0.85;
    const outerGlassMidX = (L.outerRafterX + L.centerBayHalfW) * 0.5;
    const centerGlassW = L.centerBayHalfW * 2.0 - L.rafterW * 0.85;
    const glassSlopeLen = L.slopeLen - 0.10;
    const outerGlassGeo = makeRoundedBox(outerGlassW, 0.018, glassSlopeLen, 0.004, 1, 2.2);
    const centerGlassGeo = makeRoundedBox(centerGlassW, 0.018, glassSlopeLen, 0.004, 1, 2.2);

    for (const sideZ of [1, -1]) {
        const zTag = sideZ > 0 ? 'f' : 'b';
        const midZ = sideZ * L.eaveZ * 0.5;
        const midY = L.curbH + L.roofPitch * 0.5 + 0.010;
        const pitchRot = sideZ * L.slopeAngle;
        for (const sx of [-1, 1]) {
            const sTag = sx > 0 ? 'l' : 'r';
            const pane = makeMesh(`glass_pane_${zTag}_${sTag}`, outerGlassGeo, matGlass, false);
            pane.position.set(sx * outerGlassMidX, midY, midZ);
            pane.rotation.x = pitchRot;
            animGroup.add(pane);
        }
        if (sideZ < 0) {
            const backCenterPane = makeMesh('glass_pane_b_c', centerGlassGeo, matGlass, false);
            backCenterPane.position.set(0, midY, midZ);
            backCenterPane.rotation.x = pitchRot;
            animGroup.add(backCenterPane);
        }
    }
    outerGlassGeo.dispose();
    centerGlassGeo.dispose();

    // 5. Interior Steel Tension Tie-Rod & King-Post Truss (visible through glass)
    const turnbuckleGeo = new THREE.CylinderGeometry(0.024, 0.024, 0.14, 8);
    turnbuckleGeo.rotateX(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        const sTag = sx > 0 ? 'l' : 'r';
        const trussX = sx * L.centerBayHalfW;
        const rodY = L.curbH - 0.02;
        makeStrutBetween(`tie_rod_${sTag}`, [trussX, rodY, -L.eaveZ + 0.04], [trussX, rodY, L.eaveZ - 0.04], L.rRod, matHardware, { embed: 0.02, parent: animGroup });
        makeStrutBetween(`king_post_${sTag}`, [trussX, rodY, 0], [trussX, L.ridgeY - 0.02, 0], L.rRod * 1.15, matHardware, { embed: 0.02, parent: animGroup });

        const tb = makeMesh(`turnbuckle_${sTag}`, turnbuckleGeo, matHardware);
        tb.position.set(trussX, rodY, 0);
        animGroup.add(tb);
    }
    turnbuckleGeo.dispose();

    // 6. Articulated Hinged Skylight Vent (lid_pivot at ridge z = 0 <= baseCenter.z, opens upward -X)
    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.ridgeY + 0.024, 0], {
        role: 'skylight_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-48, 0] }, defaultOpenRatio: openAmount
    }));
    const lidOpenOff = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 0.72, 0, 0] });

    const ventSlopeHolder = makeOffsetGroup(lidOpenOff, 'vent_slope_frame', { rot: [L.slopeAngle, 0, 0] });
    const ventW = L.centerBayHalfW * 2.0 - L.rafterW - 0.012;
    const ventLen = L.slopeLen - 0.08;
    const sashBar = 0.044;
    const sashH = 0.046;

    const sashTop = markNamedPart(makeMesh('vent_sash_top', makeRoundedBox(ventW, sashH, sashBar, 0.008, 1, 2.5), matTrim));
    sashTop.position.set(0, 0, sashBar * 0.5 + 0.02);
    const sashBot = makeMesh('vent_sash_bot', makeRoundedBox(ventW, sashH, sashBar, 0.008, 1, 2.5), matTrim);
    sashBot.position.set(0, 0, ventLen - sashBar * 0.5 + 0.02);

    const sideRailLen = ventLen - sashBar * 2.0;
    const sideRailGeo = makeRoundedBox(sashBar, sashH, sideRailLen, 0.008, 1, 2.5);
    const sashLeft = makeMesh('vent_sash_l', sideRailGeo, matTrim);
    sashLeft.position.set(ventW * 0.5 - sashBar * 0.5, 0, ventLen * 0.5 + 0.02);
    const sashRight = makeMesh('vent_sash_r', sideRailGeo, matTrim);
    sashRight.position.set(-(ventW * 0.5 - sashBar * 0.5), 0, ventLen * 0.5 + 0.02);
    sideRailGeo.dispose();

    const ventGlass = markNamedPart(makeMesh('vent_glass_pane', makeRoundedBox(ventW - sashBar * 1.8, 0.018, sideRailLen + 0.01, 0.004, 1, 2.2), matGlass, false));
    ventGlass.position.set(0, -0.004, ventLen * 0.5 + 0.02);

    const ventHandle = markNamedPart(makeMesh('vent_latch_handle', bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.026, 0.036, 0.008, 1, 2.6)), matHardware));
    ventHandle.position.set(0, 0.032, ventLen - sashBar * 0.5 + 0.02);

    ventSlopeHolder.add(sashTop, sashBot, sashLeft, sashRight, ventGlass, ventHandle);

    const hingeGeo = new THREE.CylinderGeometry(L.rHinge, L.rHinge, 0.072, 10);
    hingeGeo.rotateZ(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        const hTag = sx > 0 ? 'l' : 'r';
        const knuckle = makeMesh(`vent_hinge_${hTag}`, hingeGeo, matHardware);
        knuckle.position.set(sx * (ventW * 0.36), 0.006, 0.012);
        lidOpenOff.add(knuckle);
    }
    hingeGeo.dispose();

    // 7. Exterior Solar Shading Louvers (structure knob — strictly clear of skylight vent sweep arc)
    if (L.hasSolarLouvers) {
        const outerLouverW = (L.outerRafterX - L.centerBayHalfW) - 0.08;
        const outerLouverX = (L.outerRafterX + L.centerBayHalfW) * 0.5;
        const louverBladeGeo = bakeConvexEdgeHighlight(makeRoundedBox(outerLouverW, 0.018, 0.095, 0.005, 1, 2.5));
        const louverBrkGeo = makeRoundedBox(0.024, 0.068, 0.036, 0.005, 1, 2.4);

        for (const sideZ of [1, -1]) {
            const zTag = sideZ > 0 ? 'f' : 'b';
            for (const frac of [0.58, 0.80]) {
                const lz = sideZ * L.eaveZ * frac;
                const ly = L.ridgeY - L.roofPitch * frac + 0.092;
                for (const sx of [-1, 1]) {
                    const sTag = sx > 0 ? 'l' : 'r';
                    const blade = makeMesh(`solar_louver_${zTag}_${sTag}_${frac > 0.7 ? 2 : 1}`, louverBladeGeo, matHardware);
                    blade.position.set(sx * outerLouverX, ly, lz);
                    blade.rotation.x = sideZ * (L.slopeAngle + 0.32);
                    animGroup.add(blade);
                }
            }
            for (const sx of [-1, 1]) {
                const sTag = sx > 0 ? 'l' : 'r';
                const brk = makeMesh(`louver_bracket_${zTag}_${sTag}`, louverBrkGeo, matTrim);
                brk.position.set(sx * outerLouverX, L.ridgeY - L.roofPitch * 0.69 + 0.056, sideZ * L.eaveZ * 0.69);
                brk.rotation.x = sideZ * L.slopeAngle;
                animGroup.add(brk);
            }
        }
        louverBladeGeo.dispose();
        louverBrkGeo.dispose();
    }

    // 8. Recessed Architectural Night LED Strips (localized <= 10% accent rule)
    const ledGeo = makeRoundedBox(L.tileW - L.curbW * 2.0 - 0.12, 0.022, 0.026, 0.005, 1, 2.2);
    for (const sideZ of [1, -1]) {
        const zTag = sideZ > 0 ? 'f' : 'b';
        const strip = markNamedPart(makeMesh(`curb_led_strip_${zTag}`, ledGeo, matLed, false));
        strip.position.set(0, L.curbH - 0.038, sideZ * (L.tileD * 0.5 - L.curbW - 0.012));
        animGroup.add(strip);
    }
    ledGeo.dispose();

    // 9. Sockets & Analytical Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_roof', 'modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_roof', 'modular_wall'] });
    addSocket('interior_socket', animGroup, [0, 0.02, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('top_stack', animGroup, [0, L.ridgeY + 0.088, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addCollider({
        name: 'col_curb_base', type: 'box', parentNode: animGroup,
        center: [0, L.curbH * 0.5, 0], halfExtents: [L.tileW * 0.5, L.curbH * 0.5, L.tileD * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_roof_slope_f', type: 'box', parentNode: animGroup,
        center: [0, L.curbH + L.roofPitch * 0.5, L.eaveZ * 0.5],
        rot: [L.slopeAngle, 0, 0],
        halfExtents: [L.tileW * 0.5, 0.055, L.slopeLen * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_roof_slope_b', type: 'box', parentNode: animGroup,
        center: [0, L.curbH + L.roofPitch * 0.5, -L.eaveZ * 0.5],
        rot: [-L.slopeAngle, 0, 0],
        halfExtents: [L.tileW * 0.5, 0.055, L.slopeLen * 0.5],
        layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}