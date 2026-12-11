// Asset: cash_duffel_bag | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Vinyl-chibi heist cash duffel bag with recessed unzipped mouth, banded $100 stacks, optional gold bullion & draped shoulder strap.
// Rig: handheld_showcase | Socket: pickup_center (provides: pickup) | Align: auto-bottom

export const meta = {
    id: 'cash_duffel_bag',
    name: 'Cash Duffel Bag',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.34, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'loot_container', 'currency_bundle'],
    sceneTags: ['cash', 'duffel_bag', 'loot', 'pickup', 'heist', 'money', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tactical_olive', options: ['tactical_olive', 'heist_noir', 'crimson_vault'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bagLength: { type: 'number', group: 'proportion', default: 0.54, min: 0.44, max: 0.64, step: 0.05 },
        cashOverflow: { type: 'select', group: 'structure', default: 'overflowing', options: ['zipped_peek', 'overflowing', 'jackpot_gold'] },
        hasShoulderStrap: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Heist Overflow',
            values: { colorway: 'tactical_olive', accentColor: '', bagLength: 0.54, cashOverflow: 'overflowing', hasShoulderStrap: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Stash',
            values: { colorway: 'heist_noir', accentColor: '', bagLength: 0.44, cashOverflow: 'zipped_peek', hasShoulderStrap: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Vault Jackpot',
            values: { colorway: 'crimson_vault', accentColor: '', bagLength: 0.64, cashOverflow: 'jackpot_gold', hasShoulderStrap: true, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Night Tracker Run',
            values: { colorway: 'heist_noir', accentColor: '#00E5FF', bagLength: 0.54, cashOverflow: 'overflowing', hasShoulderStrap: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Bullion Drop Bag',
            values: { colorway: 'crimson_vault', accentColor: '#FF9E2C', bagLength: 0.49, cashOverflow: 'jackpot_gold', hasShoulderStrap: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['golden_vault_safe', 'banded_cash_pallet', 'tactical_crowbar_tool', 'armored_getaway_van'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeLoftSurface, makeTaperedTube, makeSubdividedSheet,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tactical_olive', 'heist_noir', 'crimson_vault'], 'tactical_olive');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bagLength = clamp(options.bagLength, 0.44, 0.64, 0.54);
    const cashOverflow = pick(options.cashOverflow, ['zipped_peek', 'overflowing', 'jackpot_gold'], 'overflowing');
    const hasShoulderStrap = options.hasShoulderStrap !== undefined ? Boolean(options.hasShoulderStrap) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, bagLength, cashOverflow, hasShoulderStrap, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, rarity: cashOverflow === 'jackpot_gold' ? 'legendary' : 'epic'
    });

    const PALETTES = {
        tactical_olive: {
            body: '#3F5D46', leather: '#523825', webbing: '#2B3038',
            hardware: '#D4A24C', band: '#E6C265', led: '#00E5FF', pocketAccent: '#C9963E'
        },
        heist_noir: {
            body: '#363D49', leather: '#242830', webbing: '#4A515E',
            hardware: '#B8C4D0', band: '#D94E4E', led: '#00E5FF', pocketAccent: '#3D8BFF'
        },
        crimson_vault: {
            body: '#9E313F', leather: '#47281F', webbing: '#2B2D34',
            hardware: '#E0AE4E', band: '#F0D078', led: '#FF9E2C', pocketAccent: '#E0AE4E'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.tactical_olive;
    const ledHex = resolveHex(accentColor, pal.led);
    const bandHex = resolveHex(accentColor, pal.band);

    const L = strictLayout({
        S,
        bagW: bagLength * S,
        halfW: bagLength * 0.5 * S,
        rBodyY: 0.132 * S,
        rBodyZ: 0.145 * S,
        footH: 0.014 * S,
        baseH: 0.036 * S,
        bodyCenterY: 0.146 * S,
        strapX: bagLength * 0.255 * S,
        mouthW: bagLength * 0.70 * S,
        mouthH: 0.068 * S,
        mouthD: 0.145 * S,
        billW: 0.118 * S,
        billD: 0.062 * S,
        stackH: 0.030 * S,
        bandW: 0.032 * S,
        rRing: 0.020 * S,
        rStud: 0.008 * S,
        rLed: 0.008 * S,
        weathering: roleProfile.weatheringPreset || 'subtle'
    });

    const matBody = makeMat('mat_duffel_body', 'primary_surface', {
        color: pal.body, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold', aoMode: 'warm', weathering: L.weathering
    });
    const matLeather = makeMat('mat_duffel_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.66, metalness: 0.04, microKind: 'leather', aoMode: 'warm', weathering: L.weathering
    });
    const matWebbing = makeMat('mat_duffel_webbing', 'cloth_accent', {
        color: pal.webbing, roughness: 0.88, metalness: 0.0, microKind: 'woven_basket', aoMode: 'warm'
    });
    const matLiner = makeMat('mat_duffel_liner', 'secondary_trim', {
        color: '#20242B', roughness: 0.90, metalness: 0.0, microKind: 'cloth'
    });
    const matRubber = makeMat('mat_duffel_rubber', 'secondary_trim', {
        color: '#262A32', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matHardware = makeMat('mat_duffel_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCash = makeMat('mat_cash_bill', 'cloth_accent', {
        color: '#6DA668', roughness: 0.76, metalness: 0.0, microKind: 'cloth', aoMode: 'warm'
    });
    const matBand = makeMat('mat_cash_band', 'wood_natural', {
        color: bandHex, roughness: 0.70, metalness: 0.02
    });
    const matGold = makeMat('mat_gold_bullion', 'metal_hardware', {
        color: '#F2C14E', roughness: 0.16, metalness: 0.58, hdrMetalness: 0.94
    });
    const matLed = makeMat('mat_tracker_led', 'emissive_core', {
        color: ledHex, roughness: 0.14, metalness: 0.10,
        emissive: ledHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: ledHex, dayEmissiveIntensity: 0.25,
        nightEmissive: ledHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matDecalBadge = makeCanvasDecal('decal_duffel_badge', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1E232B';
        ctx.strokeStyle = '#E0AE4E';
        ctx.lineWidth = 14;
        ctx.beginPath();
        ctx.roundRect(18, 18, w - 36, h - 36, 28);
        ctx.fill();
        ctx.stroke();

        ctx.strokeStyle = 'rgba(224,174,78,0.45)';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.roundRect(38, 38, w - 76, h - 76, 18);
        ctx.stroke();

        ctx.fillStyle = '#F2C14E';
        ctx.font = 'bold 150px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('$', w * 0.5, h * 0.44, w * 0.72);

        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 54px sans-serif';
        ctx.fillText('VAULT LOOT', w * 0.5, h * 0.78, w * 0.76);
    }, { width: 512, height: 384, roughness: 0.55, metalness: 0.12 });

    const matDecalBill = makeCanvasDecal('decal_cash_bill_top', (ctx, w, h) => {
        ctx.fillStyle = '#7BB874';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#2F5E34';
        ctx.lineWidth = 16;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.strokeStyle = '#3E7542';
        ctx.lineWidth = 6;
        ctx.strokeRect(36, 36, w - 72, h - 72);

        ctx.fillStyle = '#DDF0D5';
        ctx.beginPath();
        ctx.ellipse(w * 0.5, h * 0.5, w * 0.17, h * 0.30, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#2F5E34';
        ctx.lineWidth = 8;
        ctx.stroke();

        ctx.fillStyle = '#234727';
        ctx.font = 'bold 78px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('$', w * 0.5, h * 0.51, w * 0.26);

        ctx.font = 'bold 46px sans-serif';
        ctx.fillText('100', w * 0.17, h * 0.25, w * 0.22);
        ctx.fillText('100', w * 0.83, h * 0.25, w * 0.22);
        ctx.fillText('100', w * 0.17, h * 0.77, w * 0.22);
        ctx.fillText('100', w * 0.83, h * 0.77, w * 0.22);
    }, { width: 512, height: 256, roughness: 0.76, metalness: 0.0, transparent: false });

    const matDecalTag = makeCanvasDecal('decal_rear_manifest', (ctx, w, h) => {
        ctx.fillStyle = '#F6ECD4';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#4A3624';
        ctx.lineWidth = 12;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#B8333D';
        ctx.fillRect(28, 28, w - 56, 52);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('RESERVE BAG', w * 0.5, 55, w - 72);
        ctx.fillStyle = '#262A30';
        ctx.font = 'bold 42px monospace';
        ctx.fillText('ID #09-100K', w * 0.5, h * 0.62, w - 64);
        ctx.fillStyle = '#525964';
        ctx.font = 'bold 26px monospace';
        ctx.fillText('SEALED · VERIFIED', w * 0.5, h * 0.82, w - 64);
    }, { width: 384, height: 256, roughness: 0.78, metalness: 0.0, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tactical_olive;
        const glowHex = rHex(applied.accentColor, p.led);
        const strapBandHex = rHex(applied.accentColor, p.band);
        if (matByName.mat_duffel_body) matByName.mat_duffel_body.color.set(p.body);
        if (matByName.mat_duffel_leather) matByName.mat_duffel_leather.color.set(p.leather);
        if (matByName.mat_duffel_webbing) matByName.mat_duffel_webbing.color.set(p.webbing);
        if (matByName.mat_duffel_hardware) matByName.mat_duffel_hardware.color.set(p.hardware);
        if (matByName.mat_cash_band) matByName.mat_cash_band.color.set(strapBandHex);
        if (matByName.mat_tracker_led) {
            matByName.mat_tracker_led.color.set(glowHex);
            setDayEmissive(matByName.mat_tracker_led, glowHex, 0.25);
            setNightEmissive(matByName.mat_tracker_led, glowHex, 1.55);
        }
    });

    // Helper: duffel cross-section in (u = +Y, v = +Z) plane
    const makeDuffelProfile = (ry, rz, flatBottom = 0.84) => {
        const pts = [];
        const n = 14;
        for (let i = 0; i < n; i++) {
            const a = (i / n) * Math.PI * 2;
            const c = Math.cos(a);
            const s = Math.sin(a);
            const sq = 0.82;
            let u = Math.sign(c) * Math.pow(Math.abs(c), sq) * ry;
            let v = Math.sign(s) * Math.pow(Math.abs(s), sq) * rz;
            if (u < 0) u *= flatBottom;
            if (u < -ry * 0.2) v *= 1.05;
            pts.push([u, v]);
        }
        return pts;
    };

    // 1. Grounded Rubber Base Feet + Reinforced Leather Base Tub
    const footGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.025 * S, L.footH * 0.7], [0.020 * S, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]
    ], 10);
    const footCoords = [
        [-L.halfW * 0.72, -L.rBodyZ * 0.56],
        [L.halfW * 0.72, -L.rBodyZ * 0.56],
        [-L.halfW * 0.72, L.rBodyZ * 0.56],
        [L.halfW * 0.72, L.rBodyZ * 0.56]
    ];
    for (const [fi, [fx, fz]] of footCoords.entries()) {
        const foot = makeMesh(`bag_rubber_foot_${fi + 1}`, footGeo, matRubber);
        foot.position.set(fx, 0, fz);
        animGroup.add(foot);
    }
    footGeo.dispose();

    const baseTubGeo = makeRoundedBox(L.bagW * 0.94, L.baseH, L.rBodyZ * 1.84, 0.018 * S, 2, 2.35);
    const baseTub = makeMesh('bag_leather_base_tub', baseTubGeo, matLeather);
    baseTub.position.set(0, L.footH + L.baseH * 0.5, 0);
    animGroup.add(markNamedPart(baseTub));
    baseTubGeo.dispose();

    // 2. Main Soft-Sculpted Bulging Duffel Body (Loft along X)
    const bodyPath = [
        [-L.halfW, L.bodyCenterY, 0],
        [-L.halfW * 0.65, L.bodyCenterY + 0.004 * S, 0],
        [0, L.bodyCenterY + 0.006 * S, 0],
        [L.halfW * 0.65, L.bodyCenterY + 0.004 * S, 0],
        [L.halfW, L.bodyCenterY, 0]
    ];
    const bodyStations = [
        { t: 0.0, profile: makeDuffelProfile(L.rBodyY * 0.86, L.rBodyZ * 0.86) },
        { t: 0.16, profile: makeDuffelProfile(L.rBodyY * 0.98, L.rBodyZ * 0.98) },
        { t: 0.50, profile: makeDuffelProfile(L.rBodyY * 1.04, L.rBodyZ * 1.07) },
        { t: 0.84, profile: makeDuffelProfile(L.rBodyY * 0.98, L.rBodyZ * 0.98) },
        { t: 1.0, profile: makeDuffelProfile(L.rBodyY * 0.86, L.rBodyZ * 0.86) }
    ];
    const bodyGeo = makeLoftSurface(bodyPath, bodyStations, {
        tubularSeg: 18, radialSeg: 16, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
    });
    const bodyMesh = makeMesh('bag_main_body', bodyGeo, matBody);
    animGroup.add(markNamedPart(bodyMesh));
    bodyGeo.dispose();

    // 3. Sculpted Leather End Caps, Piping Loops & Side Grab Handles (L & R)
    const endCapPts = makeDuffelProfile(L.rBodyY * 0.84, L.rBodyZ * 0.84);
    const endCapGeo = makeBeveledExtrude(endCapPts, 0.018 * S, 0.005 * S, { axis: 'x', bevelSegments: 2 });
    const dRingPts = [];
    for (let i = 0; i <= 10; i++) {
        const a = (i / 10) * Math.PI * 2;
        dRingPts.push([0, Math.cos(a) * L.rRing, Math.sin(a) * L.rRing * 1.15]);
    }
    const dRingGeo = bakeConvexEdgeHighlight(makeTaperedTube(dRingPts, 0.0045 * S, 10, 6, { closed: true }));
    const rivetGeo = new THREE.SphereGeometry(L.rStud, 8, 6);

    for (const [si, sgn] of [-1, 1].entries()) {
        const tag = sgn < 0 ? 'r' : 'l';
        const capX = sgn * (L.halfW + 0.004 * S);
        const cap = makeMesh(`bag_end_cap_${tag}`, endCapGeo, matLeather);
        cap.position.set(capX, L.bodyCenterY, 0);
        animGroup.add(markNamedPart(cap));

        const pipePts = endCapPts.map(([u, v]) => [sgn * (L.halfW - 0.006 * S), L.bodyCenterY + u * 1.03, v * 1.03]);
        const pipeGeo = makeTaperedTube(pipePts, 0.008 * S, 16, 6, { closed: true });
        animGroup.add(makeMesh(`bag_end_piping_${tag}`, pipeGeo, matWebbing));
        pipeGeo.dispose();

        // Side grab handle arch
        const sideHandlePts = [
            [sgn * (L.halfW + 0.005 * S), L.bodyCenterY + 0.010 * S, -0.048 * S],
            [sgn * (L.halfW + 0.036 * S), L.bodyCenterY + 0.014 * S, -0.028 * S],
            [sgn * (L.halfW + 0.042 * S), L.bodyCenterY + 0.016 * S, 0],
            [sgn * (L.halfW + 0.036 * S), L.bodyCenterY + 0.014 * S, 0.028 * S],
            [sgn * (L.halfW + 0.005 * S), L.bodyCenterY + 0.010 * S, 0.048 * S]
        ];
        const sideHandleGeo = makeTaperedTube(sideHandlePts, 0.011 * S, 10, 6, { profile: 'strap', aspect: 0.45 });
        animGroup.add(makeMesh(`bag_end_handle_${tag}`, sideHandleGeo, matWebbing));
        sideHandleGeo.dispose();

        // D-ring anchor tab + brass D-ring at upper end cap
        const tabGeo = makeRoundedBox(0.014 * S, 0.042 * S, 0.034 * S, 0.004 * S, 1, 2.4);
        const tab = makeMesh(`bag_dring_tab_${tag}`, tabGeo, matLeather);
        tab.position.set(sgn * (L.halfW + 0.009 * S), L.bodyCenterY + L.rBodyY * 0.42, 0);
        animGroup.add(tab);
        tabGeo.dispose();

        const dRing = makeMesh(`bag_end_dring_${tag}`, dRingGeo, matHardware);
        dRing.position.set(sgn * (L.halfW + 0.022 * S), L.bodyCenterY + L.rBodyY * 0.48, 0);
        animGroup.add(dRing);

        for (const [ri, rz] of [-0.046 * S, 0.046 * S].entries()) {
            const rv = makeMesh(`bag_end_rivet_${tag}_${ri + 1}`, rivetGeo, matHardware);
            rv.position.set(sgn * (L.halfW + 0.014 * S), L.bodyCenterY + 0.010 * S, rz);
            animGroup.add(rv);
        }
    }
    endCapGeo.dispose();
    dRingGeo.dispose();

    // 4. Recessed Top Unzipped Mouth, Rolled Flaps & Brass Zipper Hardware
    const mouthCenterY = L.bodyCenterY + L.rBodyY * 0.82;
    const cavityGeo = makeRecessedPanel(L.mouthW, L.mouthH, L.mouthD, 0.018 * S, L.mouthH * 0.78, 0.006 * S, { upAxis: '+y' });
    const cavity = makeMesh('bag_unzipped_cavity', cavityGeo, matLiner);
    cavity.position.set(0, mouthCenterY, 0);
    animGroup.add(markNamedPart(cavity));
    cavityGeo.dispose();

    const flapTilt = cashOverflow === 'zipped_peek' ? 0.36 : 0.72;
    const flapGeo = makeRoundedBox(L.mouthW * 0.98, 0.014 * S, 0.048 * S, 0.005 * S, 1, 2.3);
    const zipTrackGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.mouthW * 0.96, 0.009 * S, 0.012 * S, 0.003 * S, 1, 2.4));
    for (const [fi, zSgn] of [-1, 1].entries()) {
        const tag = zSgn > 0 ? 'front' : 'back';
        const flap = makeMesh(`bag_zipper_flap_${tag}`, flapGeo, matBody);
        flap.position.set(0, mouthCenterY + L.mouthH * 0.42, zSgn * (L.mouthD * 0.48 + 0.012 * S));
        flap.rotation.x = zSgn * flapTilt;
        animGroup.add(flap);

        const track = makeMesh(`bag_zipper_track_${tag}`, zipTrackGeo, matHardware);
        track.position.set(0, mouthCenterY + L.mouthH * 0.46, zSgn * (L.mouthD * 0.48 + 0.022 * S));
        track.rotation.x = zSgn * flapTilt;
        animGroup.add(track);
    }
    flapGeo.dispose();
    zipTrackGeo.dispose();

    // Twin Brass Zipper Pulls at left/right mouth ends
    const pullGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.010 * S, 0.016 * S, 0.003 * S, 1, 2.5));
    for (const [pi, xSgn] of [-1, 1].entries()) {
        const pull = makeMesh(`bag_zipper_pull_${pi + 1}`, pullGeo, matHardware);
        pull.position.set(xSgn * (L.mouthW * 0.48), mouthCenterY + L.mouthH * 0.44, 0.012 * S);
        pull.rotation.z = -xSgn * 0.35;
        animGroup.add(pull);
    }
    pullGeo.dispose();

    // 5. Wrap-Around Webbing Straps & Arched Carry Handles
    const strapLoopProfile = makeDuffelProfile(L.rBodyY * 1.07, L.rBodyZ * 1.11);
    const handleSplay = cashOverflow === 'zipped_peek' ? 0.036 * S : 0.068 * S;
    const handleH = 0.115 * S;

    for (const [si, xSgn] of [-1, 1].entries()) {
        const sx = xSgn * L.strapX;
        const loopPts = strapLoopProfile.map(([u, v]) => [sx, L.bodyCenterY + u, v]);
        const loopGeo = makeTaperedTube(loopPts, 0.014 * S, 18, 6, { closed: true, profile: 'strap', aspect: 0.28 });
        animGroup.add(makeMesh(`bag_webbing_wrap_${si + 1}`, loopGeo, matWebbing));
        loopGeo.dispose();

        // Reinforced leather anchor patches on front & back upper shoulder
        const patchGeo = makeRoundedBox(0.044 * S, 0.040 * S, 0.014 * S, 0.004 * S, 1, 2.4);
        for (const [zi, zSgn] of [-1, 1].entries()) {
            const patch = makeMesh(`bag_handle_patch_${si + 1}_${zi + 1}`, patchGeo, matLeather);
            patch.position.set(sx, L.bodyCenterY + L.rBodyY * 0.56, zSgn * (L.rBodyZ * 0.92));
            patch.rotation.x = -zSgn * 0.52;
            animGroup.add(patch);

            const rv = makeMesh(`bag_handle_rivet_${si + 1}_${zi + 1}`, rivetGeo, matHardware);
            rv.position.set(sx, L.bodyCenterY + L.rBodyY * 0.58, zSgn * (L.rBodyZ * 0.96));
            animGroup.add(rv);
        }
        patchGeo.dispose();
    }

    // Front & Back Arched Carry Handles + Rolled Leather Grip Sleeves
    const gripSleeveGeo = makeLatheProfile([
        [0, -0.048 * S], [0.018 * S, -0.048 * S], [0.022 * S, -0.028 * S],
        [0.022 * S, 0.028 * S], [0.018 * S, 0.048 * S], [0, 0.048 * S]
    ], 12);
    for (const [hi, zSgn] of [-1, 1].entries()) {
        const tag = zSgn > 0 ? 'front' : 'back';
        const zBase = zSgn * (L.rBodyZ * 0.88);
        const zPeak = zSgn * (L.rBodyZ * 0.52 + handleSplay);
        const yBase = L.bodyCenterY + L.rBodyY * 0.58;
        const yPeak = mouthCenterY + L.mouthH * 0.5 + handleH;
        const hPts = [
            [-L.strapX, yBase, zBase],
            [-L.strapX * 0.88, yPeak * 0.88, zPeak * 1.06],
            [-L.strapX * 0.42, yPeak, zPeak],
            [0, yPeak + 0.006 * S, zPeak],
            [L.strapX * 0.42, yPeak, zPeak],
            [L.strapX * 0.88, yPeak * 0.88, zPeak * 1.06],
            [L.strapX, yBase, zBase]
        ];
        const hGeo = makeTaperedTube(hPts, 0.011 * S, 16, 6, { profile: 'strap', aspect: 0.55 });
        animGroup.add(markNamedPart(makeMesh(`bag_carry_handle_${tag}`, hGeo, matWebbing)));
        hGeo.dispose();

        const grip = makeMesh(`bag_handle_grip_${tag}`, gripSleeveGeo, matLeather);
        grip.position.set(0, yPeak + 0.005 * S, zPeak);
        grip.rotation.z = Math.PI * 0.5;
        animGroup.add(grip);
    }
    gripSleeveGeo.dispose();

    // 6. Front Hero Pocket (+Z) with Vault Decal & Back Utility Pocket (-Z) with Manifest Tag
    const frontPocketW = L.bagW * 0.42;
    const frontPocketH = L.rBodyY * 1.02;
    const frontPocketD = 0.036 * S;
    const frontPocketGeo = makeRoundedBox(frontPocketW, frontPocketH, frontPocketD, 0.010 * S, 2, 2.35);
    const frontPocket = makeMesh('bag_front_pocket', frontPocketGeo, matLeather);
    frontPocket.position.set(0, L.bodyCenterY - 0.006 * S, L.rBodyZ * 0.99);
    animGroup.add(markNamedPart(frontPocket));
    frontPocketGeo.dispose();

    const fZipGeo = bakeConvexEdgeHighlight(makeRoundedBox(frontPocketW * 0.86, 0.009 * S, 0.010 * S, 0.003 * S, 1, 2.4));
    const fZip = makeMesh('bag_front_pocket_zip', fZipGeo, matHardware);
    fZip.position.set(0, L.bodyCenterY + frontPocketH * 0.34, L.rBodyZ * 0.99 + frontPocketD * 0.48);
    animGroup.add(fZip);
    fZipGeo.dispose();

    const fPullGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.024 * S, 0.008 * S, 0.003 * S, 1, 2.4));
    const fPull = makeMesh('bag_front_pocket_pull', fPullGeo, matHardware);
    fPull.position.set(frontPocketW * 0.36, L.bodyCenterY + frontPocketH * 0.24, L.rBodyZ * 0.99 + frontPocketD * 0.54);
    fPull.rotation.z = 0.22;
    animGroup.add(fPull);
    fPullGeo.dispose();

    mountSurfaceDecal('decal_front_vault_emblem', frontPocket, matDecalBadge, [frontPocketW * 0.62, frontPocketH * 0.58], {
        face: '+z', surfaceOffset: 0.0045, offsetUV: [0, -0.010 * S], conformToSurface: 'auto'
    });

    // Rear (-Z) Trolley Pass-Through Band & ID Manifest Pocket (Back-3/4 Polish)
    const backBandGeo = makeRoundedBox(L.bagW * 0.54, 0.042 * S, 0.014 * S, 0.004 * S, 1, 2.3);
    const backBand = makeMesh('bag_rear_trolley_band', backBandGeo, matWebbing);
    backBand.position.set(0, L.bodyCenterY + 0.005 * S, -(L.rBodyZ * 1.03));
    animGroup.add(backBand);
    backBandGeo.dispose();

    const backTagFrameGeo = makeRoundedBox(0.112 * S, 0.076 * S, 0.012 * S, 0.004 * S, 1, 2.4);
    const backTagFrame = makeMesh('bag_rear_id_holder', backTagFrameGeo, matLeather);
    backTagFrame.position.set(0, L.bodyCenterY + 0.005 * S, -(L.rBodyZ * 1.06));
    animGroup.add(markNamedPart(backTagFrame));
    backTagFrameGeo.dispose();

    mountSurfaceDecal('decal_rear_manifest_card', backTagFrame, matDecalTag, [0.092 * S, 0.058 * S], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // 7. Helper to Spawn Banded Cash Stacks & Gold Bullion Bars
    const stackGeo = makeRoundedBox(L.billW, L.stackH, L.billD, 0.004 * S, 1, 2.4);
    const bandGeo = makeRoundedBox(L.bandW, L.stackH + 0.006 * S, L.billD + 0.006 * S, 0.003 * S, 1, 2.4);

    const addCashStack = (idx, pos, rot, withDecal = false) => {
        const g = new THREE.Group();
        g.name = `cash_stack_grp_${idx}`;
        g.position.set(pos[0], pos[1], pos[2]);
        g.rotation.set(rot[0], rot[1], rot[2]);
        const stack = makeMesh(`cash_stack_${idx}`, stackGeo, matCash);
        const band = makeMesh(`cash_band_${idx}`, bandGeo, matBand);
        g.add(stack, band);
        animGroup.add(g);
        if (withDecal) {
            mountSurfaceDecal(`decal_bill_top_${idx}`, stack, matDecalBill, [L.billW * 0.90, L.billD * 0.86], {
                face: '+y', surfaceOffset: 0.0045, parent: g
            });
        }
        return g;
    };

    const mouthFloorY = mouthCenterY + L.mouthH * 0.14;
    const baseStacks = [
        { p: [-L.mouthW * 0.28, mouthFloorY + 0.012 * S, -0.018 * S], r: [0.08, 0.14, 0.18], d: true },
        { p: [0, mouthFloorY + 0.016 * S, 0.010 * S], r: [-0.06, -0.08, -0.05], d: true },
        { p: [L.mouthW * 0.28, mouthFloorY + 0.012 * S, -0.012 * S], r: [0.05, -0.18, -0.16], d: true },
        { p: [-L.mouthW * 0.12, mouthFloorY + 0.020 * S, 0.022 * S], r: [0.14, 0.24, 0.08], d: false }
    ];
    for (const [i, st] of baseStacks.entries()) {
        addCashStack(i + 1, st.p, st.r, st.d);
    }

    if (cashOverflow !== 'zipped_peek') {
        const overflowStacks = [
            { p: [-L.mouthW * 0.19, mouthFloorY + 0.044 * S, -0.004 * S], r: [0.12, 0.32, 0.24], d: true },
            { p: [L.mouthW * 0.16, mouthFloorY + 0.046 * S, 0.008 * S], r: [-0.10, -0.26, -0.20], d: true },
            { p: [0.010 * S, mouthFloorY + 0.058 * S, -0.014 * S], r: [0.18, 0.08, -0.10], d: true },
            { p: [-L.mouthW * 0.30, mouthFloorY + 0.036 * S, 0.018 * S], r: [0.22, -0.36, 0.30], d: false }
        ];
        for (const [i, st] of overflowStacks.entries()) {
            addCashStack(baseStacks.length + i + 1, st.p, st.r, st.d);
        }

        // Fluttering loose curved banknotes tucked into the overflowing mouth
        const looseBillGeo = makeSubdividedSheet(L.billW * 0.92, L.billD * 0.92, 0.003 * S, {
            segX: 6, segY: 4, curveZ: 0.016 * S, pleatAmp: 0.004 * S, pleatCount: 1.5, centered: true
        });
        const looseSpecs = [
            { p: [-L.mouthW * 0.08, mouthFloorY + 0.072 * S, 0.034 * S], r: [0.65, 0.35, -0.28] },
            { p: [L.mouthW * 0.22, mouthFloorY + 0.068 * S, -0.028 * S], r: [-0.55, -0.45, 0.32] },
            { p: [0.025 * S, mouthFloorY + 0.078 * S, 0.012 * S], r: [0.42, 0.85, 0.18] }
        ];
        for (const [bi, lb] of looseSpecs.entries()) {
            const bill = makeMesh(`cash_loose_bill_${bi + 1}`, looseBillGeo, matCash);
            bill.position.set(lb.p[0], lb.p[1], lb.p[2]);
            bill.rotation.set(lb.r[0], lb.r[1], lb.r[2]);
            animGroup.add(bill);
        }
        looseBillGeo.dispose();

        // Grounded asymmetric stray cash stack resting at y = 0 beside front-right corner
        addCashStack(9, [L.halfW * 0.64, L.stackH * 0.5 + 0.003 * S, L.rBodyZ * 1.18], [0, -0.42 + (rand() - 0.5) * 0.08, 0], true);
    }

    if (cashOverflow === 'jackpot_gold') {
        const barW = 0.116 * S;
        const barH = 0.032 * S;
        const barD = 0.054 * S;
        const barPts = [
            [-barW * 0.50, 0], [barW * 0.50, 0],
            [barW * 0.40, barH], [-barW * 0.40, barH]
        ];
        const barGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(barPts, barD, 0.005 * S, { axis: 'z', bevelSegments: 2 }));
        const barPlacements = [
            { p: [-0.042 * S, mouthFloorY + 0.064 * S, 0.006 * S], r: [0.14, 0.28, 0.18] },
            { p: [0.068 * S, mouthFloorY + 0.060 * S, -0.010 * S], r: [-0.12, -0.34, -0.16] },
            { p: [L.halfW * 0.64, L.stackH + 0.006 * S, L.rBodyZ * 1.18], r: [0, -0.18, 0] }
        ];
        for (const [gi, gp] of barPlacements.entries()) {
            const bar = makeMesh(`gold_bullion_bar_${gi + 1}`, barGeo, matGold);
            bar.position.set(gp.p[0], gp.p[1], gp.p[2]);
            bar.rotation.set(gp.r[0], gp.r[1], gp.r[2]);
            animGroup.add(markNamedPart(bar));
        }
        barGeo.dispose();
    }

    stackGeo.dispose();
    bandGeo.dispose();

    // 8. Localized Bank GPS / Dye-Pack Security Tracker (Night Emissive Focal Accent <= 10%)
    const trackerX = -L.strapX - 0.030 * S;
    const trackerY = L.bodyCenterY + 0.010 * S;
    const trackerZ = L.rBodyZ * 1.05;
    const trackerGeo = makeRoundedBox(0.046 * S, 0.062 * S, 0.022 * S, 0.006 * S, 1, 2.4);
    const tracker = makeMesh('bag_security_tracker', trackerGeo, matRubber);
    tracker.position.set(trackerX, trackerY, trackerZ);
    tracker.rotation.set(-0.12, -0.18, 0.08);
    animGroup.add(markNamedPart(tracker));
    trackerGeo.dispose();

    const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rLed * 1.45, 0], [L.rLed * 1.45, 0.007 * S], [L.rLed * 1.0, 0.009 * S], [0, 0.009 * S]
    ], 12));
    const bezel = makeMesh('bag_tracker_bezel', bezelGeo, matHardware);
    bezel.position.set(trackerX, trackerY + 0.010 * S, trackerZ + 0.010 * S);
    bezel.rotation.set(Math.PI * 0.5 - 0.12, 0, 0.18);
    animGroup.add(bezel);
    bezelGeo.dispose();

    const ledGeo = new THREE.SphereGeometry(L.rLed, 10, 8);
    const led = makeMesh('bag_tracker_led', ledGeo, matLed, false);
    led.position.set(trackerX - 0.002 * S, trackerY + 0.010 * S, trackerZ + 0.016 * S);
    animGroup.add(markNamedPart(led));
    ledGeo.dispose();

    // 9. Optional Draped Padded Shoulder Strap & Swivel Snap Hooks
    if (hasShoulderStrap) {
        const hookGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.016 * S, 0.014 * S, 0.004 * S, 1, 2.4));
        for (const [hi, sgn] of [-1, 1].entries()) {
            const hook = makeMesh(`bag_strap_hook_${hi + 1}`, hookGeo, matHardware);
            hook.position.set(sgn * (L.halfW + 0.036 * S), L.bodyCenterY + L.rBodyY * 0.44, -0.014 * S);
            hook.rotation.y = sgn * 0.42;
            animGroup.add(hook);
        }
        hookGeo.dispose();

        const strapPts = [
            [-(L.halfW + 0.040 * S), L.bodyCenterY + L.rBodyY * 0.42, -0.018 * S],
            [-(L.halfW + 0.056 * S), L.bodyCenterY * 0.72, -L.rBodyZ * 0.78],
            [-L.halfW * 0.62, 0.048 * S, -(L.rBodyZ * 1.32)],
            [0, 0.042 * S, -(L.rBodyZ * 1.44)],
            [L.halfW * 0.62, 0.048 * S, -(L.rBodyZ * 1.32)],
            [L.halfW + 0.056 * S, L.bodyCenterY * 0.72, -L.rBodyZ * 0.78],
            [L.halfW + 0.040 * S, L.bodyCenterY + L.rBodyY * 0.42, -0.018 * S]
        ];
        const shoulderStrapGeo = makeTaperedTube(strapPts, 0.018 * S, 22, 6, { profile: 'strap', aspect: 0.28, normalHint: [0, 1, 0] });
        animGroup.add(markNamedPart(makeMesh('bag_shoulder_strap', shoulderStrapGeo, matWebbing)));
        shoulderStrapGeo.dispose();

        // Quilted leather shoulder pad resting along the rear strap apex
        const padGeo = makeRoundedBox(0.145 * S, 0.022 * S, 0.052 * S, 0.008 * S, 2, 2.3);
        const pad = makeMesh('bag_shoulder_pad', padGeo, matLeather);
        pad.position.set(0, 0.044 * S, -(L.rBodyZ * 1.44));
        animGroup.add(markNamedPart(pad));
        padGeo.dispose();

        // Brass strap length adjuster buckle
        const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.024 * S, 0.012 * S, 0.003 * S, 1, 2.4));
        const buckle = makeMesh('bag_strap_buckle', buckleGeo, matHardware);
        buckle.position.set(-L.halfW * 0.72, 0.068 * S, -(L.rBodyZ * 1.24));
        buckle.rotation.set(0.18, 0.55, 0.25);
        animGroup.add(buckle);
        buckleGeo.dispose();
    }

    rivetGeo.dispose();

    addSocket('pickup_center', animGroup, [0, L.bodyCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_duffel_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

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