// Asset: borosilicate_measuring_cup | Pack: science_edu | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'borosilicate_measuring_cup',
    name: 'Borosilicate Measuring Cup',
    pack: 'science_edu',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'clinical_lab_pro', 'volumetric_vessel'],
    sceneTags: ['science', 'lab', 'borosilicate', 'measuring_cup', 'glassware', 'clinical', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'lab_cobalt', options: ['lab_cobalt', 'amber_reagent', 'emerald_serum'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fillLevel: { type: 'number', group: 'proportion', default: 0.65, min: 0.2, max: 0.9, step: 0.05 },
        hasLidAndCoaster: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Clinical Cobalt 500mL', values: { colorway: 'lab_cobalt', accentColor: '', fillLevel: 0.65, hasLidAndCoaster: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Open Emerald Beaker', values: { colorway: 'emerald_serum', accentColor: '', fillLevel: 0.3, hasLidAndCoaster: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Amber Reagent', values: { colorway: 'amber_reagent', accentColor: '', fillLevel: 0.85, hasLidAndCoaster: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Bioluminescent Night Lab', values: { colorway: 'lab_cobalt', accentColor: '#00E5FF', fillLevel: 0.75, hasLidAndCoaster: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Stir-Rod Measure', values: { colorway: 'amber_reagent', accentColor: '#FF9E2C', fillLevel: 0.5, hasLidAndCoaster: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['erlenmeyer_reagent_flask', 'digital_lab_scale', 'borosilicate_test_tube_rack', 'magnetic_hotplate_stirrer'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeLoftSurface,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['lab_cobalt', 'amber_reagent', 'emerald_serum'], 'lab_cobalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fillLevel = clamp(options.fillLevel, 0.2, 0.9, 0.65);
    const hasLidAndCoaster = options.hasLidAndCoaster !== undefined ? Boolean(options.hasLidAndCoaster) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, fillLevel, hasLidAndCoaster, nightMode, scale: S });

    const PALETTES = {
        lab_cobalt: { enamel: '#EEF3F8', silicone: '#2B3544', liquid: '#2898E8', glow: '#00E5FF', tick: '#1E293B' },
        amber_reagent: { enamel: '#F5EFE6', silicone: '#3A322C', liquid: '#E07A22', glow: '#FF9E2C', tick: '#3B2314' },
        emerald_serum: { enamel: '#ECF6F1', silicone: '#263A34', liquid: '#24B47E', glow: '#34F5A2', tick: '#16362A' }
    };
    const pal = PALETTES[colorway] || PALETTES.lab_cobalt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const plinthH = hasLidAndCoaster ? 0.14 * S : 0.0;
    const baseRingH = 0.032 * S;
    const cupBaseY = plinthH + (hasLidAndCoaster ? 0.012 * S : baseRingH * 0.5);
    const cupH = 0.78 * S;
    const baseGlassH = 0.056 * S;
    const wallThick = 0.022 * S;
    const rBot = 0.245 * S;
    const rTop = 0.305 * S;
    const liquidMinY = cupBaseY + baseGlassH + 0.004 * S;
    const liquidUsableH = cupH - baseGlassH - 0.12 * S;
    const liquidH = Math.max(0.10 * S, liquidUsableH * fillLevel);
    const liquidTopY = liquidMinY + liquidH;

    const L = strictLayout({
        S,
        plinthW: 0.76 * S,
        plinthH,
        plinthD: 0.64 * S,
        baseRingH,
        cupBaseY,
        cupH,
        cupTopY: cupBaseY + cupH,
        baseGlassH,
        wallThick,
        rBot,
        rTop,
        rInnerBot: rBot - wallThick - 0.005 * S,
        rInnerTop: rTop - wallThick - 0.005 * S,
        liquidMinY,
        liquidH,
        liquidTopY,
        rHandleTube: 0.028 * S,
        lidH: 0.068 * S
    });

    const evalOuterR = (y) => {
        const t = Math.max(0, Math.min(1, (y - L.cupBaseY) / L.cupH));
        return L.rBot + (L.rTop - L.rBot) * t;
    };
    const evalInnerR = (y) => {
        const t = Math.max(0, Math.min(1, (y - L.cupBaseY) / L.cupH));
        return L.rInnerBot + (L.rInnerTop - L.rInnerBot) * t;
    };

    const matGlass = makeMat('mat_glass_borosilicate', 'glass_clear', {
        color: '#D8F2FF', roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.34, side: THREE.FrontSide, depthWrite: false,
        transparentLayer: 'outer', hdrClearcoat: 0.90, hdrClearcoatRoughness: 0.06, renderOrder: 6
    });
    const matLiquid = makeMat('mat_liquid_reagent', 'emissive_core', {
        color: pal.liquid, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.30 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.30, nightUseAccent: true
    });
    const matEnamel = makeMat('mat_enamel_body', 'primary_surface', {
        color: pal.enamel, roughness: 0.36, metalness: 0.08, hdrClearcoat: 0.55
    });
    const matSilicone = makeMat('mat_silicone_grip', 'secondary_trim', {
        color: pal.silicone, roughness: 0.84, metalness: 0.02, microKind: 'rubber'
    });
    const matSteel = makeMat('mat_steel_hardware', 'metal_hardware', {
        color: '#C2CDD8', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCork = makeMat('mat_cork_lid', 'wood_natural', {
        color: '#C89B67', roughness: 0.74, metalness: 0.03, microKind: 'cork'
    });
    const matLed = makeMat('mat_led_accent', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.lab_cobalt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_enamel_body) matByName.mat_enamel_body.color.set(p.enamel);
        if (matByName.mat_silicone_grip) matByName.mat_silicone_grip.color.set(p.silicone);
        if (matByName.mat_liquid_reagent) {
            matByName.mat_liquid_reagent.color.set(p.liquid);
            setDayEmissive(matByName.mat_liquid_reagent, g, 0.20);
            setNightEmissive(matByName.mat_liquid_reagent, g, 1.30);
        }
        if (matByName.mat_led_accent) {
            matByName.mat_led_accent.color.set(g);
            setDayEmissive(matByName.mat_led_accent, g, 0.32);
            setNightEmissive(matByName.mat_led_accent, g, 1.50);
        }
    });

    const latheSegs = lodSeg(32, 18);

    if (hasLidAndCoaster) {
        const plinth = markNamedPart(makeMesh('cup_lab_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.038 * S, 3, roleProfile.smoothness), matEnamel));
        plinth.position.set(0, L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const footGeo = makeRoundedBox(0.11 * S, 0.024 * S, 0.11 * S, 0.010 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`cup_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matSilicone);
                foot.position.set(sx * (L.plinthW * 0.38), 0.012 * S, sz * (L.plinthD * 0.36));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const coasterPadGeo = makeLatheProfile([
            [0, 0], [L.rBot + 0.042 * S, 0], [L.rBot + 0.048 * S, 0.010 * S],
            [L.rBot + 0.042 * S, 0.022 * S], [0, 0.022 * S]
        ], latheSegs);
        const coasterPad = markNamedPart(makeMesh('cup_coaster_pad', coasterPadGeo, matSilicone));
        coasterPad.position.set(0, L.plinthH - 0.008 * S, 0);
        animGroup.add(coasterPad);

        const coasterRingGeo = makeLatheProfile([
            [L.rBot + 0.040 * S, 0], [L.rBot + 0.062 * S, 0],
            [L.rBot + 0.064 * S, 0.016 * S], [L.rBot + 0.044 * S, 0.020 * S], [L.rBot + 0.040 * S, 0.008 * S]
        ], latheSegs);
        const coasterRing = makeMesh('cup_coaster_steel_ring', bakeConvexEdgeHighlight(coasterRingGeo), matSteel);
        coasterRing.position.set(0, L.plinthH - 0.006 * S, 0);
        animGroup.add(coasterRing);

        const ledStrip = makeMesh('cup_plinth_led_strip', makeRoundedBox(0.30 * S, 0.014 * S, 0.022 * S, 0.005 * S, 2, 2.4), matLed, false);
        ledStrip.position.set(0, L.plinthH - 0.022 * S, L.plinthD * 0.5 - 0.004 * S);
        animGroup.add(ledStrip);

        const plaqueHousing = markNamedPart(makeMesh('cup_plaque_bezel', makeRoundedBox(0.34 * S, 0.092 * S, 0.040 * S, 0.012 * S, 2, 2.6), matSteel));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, -0.006 * S, 0], animGroup);

        const mlReadout = `${Math.round(fillLevel * 500)} mL`;
        const matPlaque = makeCanvasDecal('mat_cup_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#0F1722';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#F8FAFC';
            ctx2d.font = 'bold 42px sans-serif';
            ctx2d.fillText('BORO 3.3', 28, 66, 220);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 46px monospace';
            ctx2d.fillText(mlReadout, 270, 68, 210);
            ctx2d.fillStyle = '#94A3B8';
            ctx2d.font = 'bold 24px monospace';
            ctx2d.fillText('LAB CALIBRATED 20C +/-0.5%', 28, 122, w - 56);
        }, {
            width: 512, height: 160, transparent: false,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.20, nightUseAccent: true
        });
        mountSurfaceDecal('cup_plaque_face', plaqueHousing, matPlaque, [0.285 * S, 0.068 * S], { face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup });

        const rearPort = makeMesh('cup_plinth_rear_port', makeRecessedPanel(0.24 * S, 0.062 * S, 0.036 * S, 0.018 * S, 0.020 * S, 0.005 * S, { face: '-z' }), matSilicone);
        rearPort.position.set(0, L.plinthH * 0.5, -L.plinthD * 0.5 + 0.012 * S);
        animGroup.add(rearPort);
    }

    const baseRingGeo = makeLatheProfile([
        [0, 0], [L.rBot + 0.012 * S, 0], [L.rBot + 0.018 * S, L.baseRingH * 0.45],
        [L.rBot + 0.012 * S, L.baseRingH], [L.rBot - 0.022 * S, L.baseRingH], [0, L.baseRingH * 0.65]
    ], latheSegs);
    const baseRing = markNamedPart(makeMesh('cup_base_silicone_ring', baseRingGeo, matSilicone));
    baseRing.position.set(0, L.cupBaseY - L.baseRingH * 0.45, 0);
    animGroup.add(baseRing);

    const underPlateGeo = makeLatheProfile([
        [0, 0], [L.rBot * 0.62, 0], [L.rBot * 0.64, 0.012 * S], [0, 0.012 * S]
    ], lodSeg(20, 12));
    const underPlate = makeMesh('cup_base_steel_plate', underPlateGeo, matSteel);
    underPlate.position.set(0, L.cupBaseY - L.baseRingH * 0.35, 0);
    animGroup.add(underPlate);

    const glassProfile = [
        [0, 0],
        [L.rBot * 0.88, 0],
        [L.rBot, 0.016 * S],
        [L.rBot + (L.rTop - L.rBot) * 0.25, L.cupH * 0.25],
        [L.rBot + (L.rTop - L.rBot) * 0.70, L.cupH * 0.70],
        [L.rTop, L.cupH - 0.024 * S],
        [L.rTop + 0.014 * S, L.cupH - 0.008 * S],
        [L.rTop + 0.006 * S, L.cupH],
        [L.rTop - L.wallThick * 0.55, L.cupH],
        [L.rTop - L.wallThick, L.cupH - 0.018 * S],
        [L.rBot - L.wallThick + (L.rTop - L.rBot) * 0.50, L.cupH * 0.50],
        [L.rBot - L.wallThick, L.baseGlassH + 0.016 * S],
        [L.rBot - L.wallThick - 0.014 * S, L.baseGlassH],
        [0, L.baseGlassH]
    ];
    const cupGlass = markNamedPart(makeMesh('cup_glass_vessel', makeLatheProfile(glassProfile, latheSegs), matGlass, false));
    cupGlass.position.set(0, L.cupBaseY, 0);
    animGroup.add(cupGlass);

    const rimBeadGeo = makeLatheProfile([
        [L.rTop - 0.004 * S, 0], [L.rTop + 0.016 * S, 0.004 * S],
        [L.rTop + 0.016 * S, 0.014 * S], [L.rTop - 0.004 * S, 0.018 * S], [L.rTop - 0.008 * S, 0.009 * S]
    ], latheSegs);
    const rimBead = makeMesh('cup_rim_guard_bead', rimBeadGeo, matGlass, false);
    rimBead.position.set(0, L.cupTopY - 0.019 * S, 0);
    animGroup.add(rimBead);

    const spoutPath = [
        [-L.rTop + 0.032 * S, L.cupTopY - 0.075 * S, 0],
        [-L.rTop - 0.015 * S, L.cupTopY - 0.032 * S, 0],
        [-L.rTop - 0.078 * S, L.cupTopY + 0.006 * S, 0]
    ];
    const spoutStations = [
        { t: 0.0, profile: 'd_trim', scaleX: 0.042 * S, scaleY: 0.076 * S },
        { t: 0.55, profile: 'd_trim', scaleX: 0.032 * S, scaleY: 0.056 * S },
        { t: 1.0, profile: 'd_trim', scaleX: 0.016 * S, scaleY: 0.028 * S }
    ];
    const spoutGeo = makeLoftSurface(spoutPath, spoutStations, {
        tubularSeg: lodSeg(12, 8), radialSeg: lodSeg(14, 10),
        normalHint: [0, 1, 0], binormalHint: [0, 0, 1]
    });
    const pourSpout = markNamedPart(makeMesh('cup_pour_spout', spoutGeo, matGlass, false));
    animGroup.add(pourSpout);

    const rHandTop = evalOuterR(L.cupBaseY + L.cupH * 0.80);
    const rHandBot = evalOuterR(L.cupBaseY + L.cupH * 0.22);
    const handlePts = [
        [rHandTop - 0.026 * S, L.cupBaseY + L.cupH * 0.80, 0],
        [rHandTop + 0.095 * S, L.cupBaseY + L.cupH * 0.82, 0],
        [rHandTop + 0.165 * S, L.cupBaseY + L.cupH * 0.66, 0],
        [rHandTop + 0.160 * S, L.cupBaseY + L.cupH * 0.40, 0],
        [rHandBot + 0.100 * S, L.cupBaseY + L.cupH * 0.21, 0],
        [rHandBot - 0.026 * S, L.cupBaseY + L.cupH * 0.22, 0]
    ];
    const handleGeo = makeTaperedTube(handlePts, L.rHandleTube, lodSeg(22, 14), lodSeg(12, 8), {
        profile: 'round', aspect: 1.32, widthHint: [0, 0, 1]
    });
    const glassHandle = markNamedPart(makeMesh('cup_glass_handle', handleGeo, matGlass, false));
    animGroup.add(glassHandle);

    const gripPts = [
        [rHandTop + 0.145 * S, L.cupBaseY + L.cupH * 0.72, 0],
        [rHandTop + 0.168 * S, L.cupBaseY + L.cupH * 0.60, 0],
        [rHandTop + 0.162 * S, L.cupBaseY + L.cupH * 0.42, 0],
        [rHandBot + 0.128 * S, L.cupBaseY + L.cupH * 0.28, 0]
    ];
    const gripSleeve = markNamedPart(makeMesh('cup_handle_grip_sleeve', makeTaperedTube(gripPts, L.rHandleTube + 0.008 * S, lodSeg(14, 10), lodSeg(12, 8), {
        profile: 'round', aspect: 1.36, widthHint: [0, 0, 1]
    }), matSilicone));
    animGroup.add(gripSleeve);

    const collarHandleGeo = makeRoundedBox(0.056 * S, 0.052 * S, 0.088 * S, 0.012 * S, 2, 2.5);
    const handleCollarTop = makeMesh('cup_handle_collar_top', bakeConvexEdgeHighlight(collarHandleGeo.clone()), matSteel);
    handleCollarTop.position.set(rHandTop + 0.010 * S, L.cupBaseY + L.cupH * 0.80, 0);
    const handleCollarBot = makeMesh('cup_handle_collar_bot', bakeConvexEdgeHighlight(collarHandleGeo.clone()), matSteel);
    handleCollarBot.position.set(rHandBot + 0.010 * S, L.cupBaseY + L.cupH * 0.22, 0);
    collarHandleGeo.dispose();
    animGroup.add(handleCollarTop, handleCollarBot);

    const thumbRest = makeMesh('cup_handle_thumb_rest', makeRoundedBox(0.072 * S, 0.024 * S, 0.076 * S, 0.008 * S, 2, 2.4), matSilicone);
    thumbRest.position.set(rHandTop + 0.092 * S, L.cupBaseY + L.cupH * 0.848, 0);
    thumbRest.rotation.z = -0.14;
    animGroup.add(thumbRest);

    const bandY = L.cupBaseY + L.cupH * 0.11;
    const rBand = evalOuterR(bandY);
    const steelBandGeo = makeLatheProfile([
        [rBand - 0.004 * S, 0], [rBand + 0.010 * S, 0],
        [rBand + 0.012 * S, 0.036 * S], [rBand - 0.004 * S, 0.036 * S]
    ], latheSegs);
    const steelBand = markNamedPart(makeMesh('cup_steel_collar_band', bakeConvexEdgeHighlight(steelBandGeo), matSteel));
    steelBand.position.set(0, bandY, 0);
    animGroup.add(steelBand);

    const rivetGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const rivet = makeMesh(`cup_collar_rivet_${i + 1}`, rivetGeo, matSteel);
        rivet.position.set(Math.cos(ang) * (rBand + 0.010 * S), bandY + 0.018 * S, Math.sin(ang) * (rBand + 0.010 * S));
        animGroup.add(rivet);
    }
    rivetGeo.dispose();

    const matGradFront = makeCanvasDecal('mat_cup_grad_front', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.tick;
        ctx2d.fillStyle = pal.tick;
        ctx2d.lineCap = 'round';
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.44, h * 0.14);
        ctx2d.lineTo(w * 0.44, h * 0.88);
        ctx2d.stroke();
        const labels = ['500', '400', '300', '200', '100'];
        ctx2d.font = 'bold 34px monospace';
        for (let i = 0; i < labels.length; i++) {
            const y = h * (0.18 + i * 0.165);
            ctx2d.lineWidth = 7;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.30, y);
            ctx2d.lineTo(w * 0.56, y);
            ctx2d.stroke();
            ctx2d.fillText(labels[i], w * 0.60, y + 11, w * 0.34);
            if (i < labels.length - 1) {
                const yMid = y + h * 0.0825;
                ctx2d.lineWidth = 4;
                ctx2d.beginPath();
                ctx2d.moveTo(w * 0.38, yMid);
                ctx2d.lineTo(w * 0.52, yMid);
                ctx2d.stroke();
            }
        }
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.fillText('mL  BORO 3.3', w * 0.22, h * 0.10, w * 0.66);
    }, { width: 512, height: 512, transparent: true, alphaTest: 0.12, roughness: 0.42, metalness: 0.05 });

    mountSurfaceDecal('cup_graduations_front', cupGlass, matGradFront, [0.34 * S, 0.50 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, offsetUV: [0, 0.02 * S], conformToSurface: 'auto', parent: animGroup
    });

    const matGradBack = makeCanvasDecal('mat_cup_grad_back', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.tick;
        ctx2d.fillStyle = pal.tick;
        ctx2d.lineCap = 'round';
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.56, h * 0.16);
        ctx2d.lineTo(w * 0.56, h * 0.86);
        ctx2d.stroke();
        const ozLabels = ['16 OZ', '12 OZ', '8 OZ', '4 OZ'];
        ctx2d.font = 'bold 32px monospace';
        for (let i = 0; i < ozLabels.length; i++) {
            const y = h * (0.22 + i * 0.195);
            ctx2d.lineWidth = 7;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.44, y);
            ctx2d.lineTo(w * 0.68, y);
            ctx2d.stroke();
            ctx2d.fillText(ozLabels[i], w * 0.14, y + 10, w * 0.28);
        }
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText('2 CUPS MAX', w * 0.24, h * 0.11, w * 0.56);
    }, { width: 512, height: 512, transparent: true, alphaTest: 0.12, roughness: 0.42, metalness: 0.05 });

    mountSurfaceDecal('cup_graduations_back', cupGlass, matGradBack, [0.30 * S, 0.46 * S], {
        face: '-z', surfaceOffset: 0.0045 * S, offsetUV: [0, 0.02 * S], conformToSurface: 'auto', parent: animGroup
    });

    const rLiqBot = evalInnerR(L.liquidMinY);
    const rLiqTop = evalInnerR(L.liquidTopY);
    const liquidProfile = [
        [0, 0],
        [rLiqBot * 0.92, 0],
        [rLiqBot, 0.012 * S],
        [rLiqTop, L.liquidH],
        [rLiqTop - 0.016 * S, L.liquidH - 0.008 * S],
        [rLiqTop * 0.55, L.liquidH - 0.012 * S],
        [0, L.liquidH - 0.012 * S]
    ];
    const liquidMesh = markNamedPart(makeMesh('cup_liquid_volume', makeLatheProfile(liquidProfile, latheSegs), matLiquid, false));
    liquidMesh.position.set(0, L.liquidMinY, 0);
    animGroup.add(liquidMesh);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.liquidMinY + 0.018 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 36, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const stirBar = markNamedPart(makeMesh('cup_magnetic_stir_bar', makeRoundedBox(0.15 * S, 0.032 * S, 0.034 * S, 0.014 * S, 2, 2.4), matEnamel));
    corePivot.add(stirBar);

    const bubbleSpecs = [
        { pos: [0.055 * S, L.liquidH * 0.35, 0.042 * S], r: 0.018 * S },
        { pos: [-0.062 * S, L.liquidH * 0.58, -0.028 * S], r: 0.022 * S },
        { pos: [0.018 * S, L.liquidH * 0.74, 0.068 * S], r: 0.015 * S }
    ];
    for (let i = 0; i < bubbleSpecs.length; i++) {
        const b = bubbleSpecs[i];
        const bubble = makeMesh(`cup_reagent_bubble_${i + 1}`, makeSmoothBlob(b.r, { wSeg: 10, hSeg: 8, amp: 0.04, seed: 31 + i }), matLed, false);
        bubble.position.set(b.pos[0], b.pos[1], b.pos[2]);
        bubble.userData.allowFloat = true;
        corePivot.add(bubble);
    }

    let topAnchorY = L.cupTopY;
    if (hasLidAndCoaster) {
        const lidGasketGeo = makeLatheProfile([
            [0, 0], [L.rInnerTop - 0.004 * S, 0], [L.rInnerTop + 0.002 * S, 0.018 * S],
            [L.rInnerTop + 0.002 * S, 0.036 * S], [0, 0.036 * S]
        ], latheSegs);
        const lidGasket = markNamedPart(makeMesh('cup_lid_gasket', lidGasketGeo, matSilicone));
        lidGasket.position.set(0, L.cupTopY - 0.026 * S, 0);
        animGroup.add(lidGasket);

        const lidBodyGeo = makeLatheProfile([
            [0, 0], [L.rTop + 0.020 * S, 0], [L.rTop + 0.024 * S, 0.018 * S],
            [L.rTop + 0.016 * S, L.lidH * 0.72], [L.rTop - 0.008 * S, L.lidH], [0, L.lidH]
        ], latheSegs);
        const lidBody = markNamedPart(makeMesh('cup_lid_cork_body', lidBodyGeo, matCork));
        lidBody.position.set(0, L.cupTopY - 0.004 * S, 0);
        animGroup.add(lidBody);

        const lidRimGeo = makeLatheProfile([
            [L.rTop + 0.018 * S, 0], [L.rTop + 0.030 * S, 0.004 * S],
            [L.rTop + 0.030 * S, 0.024 * S], [L.rTop + 0.014 * S, 0.028 * S]
        ], latheSegs);
        const lidRim = makeMesh('cup_lid_steel_rim', bakeConvexEdgeHighlight(lidRimGeo), matSteel);
        lidRim.position.set(0, L.cupTopY + 0.004 * S, 0);
        animGroup.add(lidRim);

        const knobGeo = makeLatheProfile([
            [0, 0], [0.048 * S, 0], [0.036 * S, 0.024 * S],
            [0.064 * S, 0.048 * S], [0.058 * S, 0.066 * S], [0, 0.070 * S]
        ], lodSeg(20, 12));
        const lidKnob = markNamedPart(makeMesh('cup_lid_steel_knob', bakeConvexEdgeHighlight(knobGeo), matSteel));
        lidKnob.position.set(0, L.cupTopY + L.lidH - 0.012 * S, 0);
        animGroup.add(lidKnob);

        const screwGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
        for (let i = 0; i < 4; i++) {
            const ang = i * Math.PI * 0.5;
            const screw = makeMesh(`cup_lid_screw_${i + 1}`, screwGeo, matSteel);
            screw.position.set(Math.cos(ang) * (L.rTop * 0.66), L.cupTopY + L.lidH - 0.002 * S, Math.sin(ang) * (L.rTop * 0.66));
            animGroup.add(screw);
        }
        screwGeo.dispose();
        topAnchorY = L.cupTopY + L.lidH + 0.065 * S;
    } else {
        const rodPts = [
            [L.rInnerBot * 0.42, L.liquidMinY + 0.006 * S, -0.02 * S],
            [-L.rInnerTop * 0.22, L.cupBaseY + L.cupH * 0.55, 0.01 * S],
            [-L.rInnerTop * 0.72, L.cupTopY + 0.16 * S, 0.03 * S]
        ];
        const stirRod = markNamedPart(makeMesh('cup_glass_stir_rod', makeTaperedTube(rodPts, 0.016 * S, lodSeg(14, 8), lodSeg(10, 6)), matGlass, false));
        const stirTip = makeMesh('cup_stir_rod_tip', makeSmoothBlob(0.022 * S, { wSeg: 10, hSeg: 8, amp: 0.02, seed: 7 }), matSilicone);
        stirTip.position.set(rodPts[0][0], rodPts[0][1], rodPts[0][2]);
        const stirBead = makeMesh('cup_stir_rod_bead', makeSmoothBlob(0.026 * S, { wSeg: 10, hSeg: 8, amp: 0.02, seed: 9 }), matSteel);
        stirBead.position.set(rodPts[2][0], rodPts[2][1], rodPts[2][2]);
        animGroup.add(stirRod, stirTip, stirBead);
        topAnchorY = L.cupTopY + 0.19 * S;
    }

    addSocket('label_anchor', animGroup, [0, topAnchorY + 0.12 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_measuring_cup_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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