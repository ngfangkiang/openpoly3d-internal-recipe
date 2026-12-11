// Asset: police_officer_cap | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Peaked Police Officer Cap with hollow host-conformed band, arched patent-leather visor, sculpted metallic badge, articulated chinstrap, and optional commander oak-leaf embroidery.

export const meta = {
    id: 'police_officer_cap',
    name: 'Police Officer Cap',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'handheld_showcase',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'socket',
        clearanceRadius: 0.28,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y',
        hairOcclusion: 'flatten_crown'
    },
    affordances: ['equippable_head', 'articulated_chinstrap'],
    sceneTags: ['police', 'cap', 'hat', 'uniform', 'wearable', 'civic'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'metro_navy', options: ['metro_navy', 'ceremonial_white', 'tactical_noir'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.92, max: 1.15, step: 0.05 },
        crownHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 },
        hasOakLeaves: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Metro Officer', values: { colorway: 'metro_navy', fitClearance: 1.0, crownHeight: 1.0, hasOakLeaves: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Patrol Cadet', values: { colorway: 'metro_navy', fitClearance: 0.92, crownHeight: 0.85, hasOakLeaves: false, openAmount: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Chief Ceremonial', values: { colorway: 'ceremonial_white', fitClearance: 1.1, crownHeight: 1.25, hasOakLeaves: true, openAmount: 0.0, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Patrol', values: { colorway: 'tactical_noir', fitClearance: 1.0, crownHeight: 1.05, hasOakLeaves: true, openAmount: 0.75, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Street Beat', values: { colorway: 'tactical_noir', fitClearance: 1.05, crownHeight: 0.95, hasOakLeaves: false, openAmount: 0.5, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['police_patrol_cruiser', 'police_badge_shield', 'tactical_duty_belt', 'aviator_patrol_sunglasses'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout, lodSeg,
        makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeLoftSurface, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['metro_navy', 'ceremonial_white', 'tactical_noir'], 'metro_navy');
    const fitClearance = clamp(options.fitClearance, 0.92, 1.15, 1.0);
    const crownHeight = clamp(options.crownHeight, 0.85, 1.25, 1.0);
    const hasOakLeaves = options.hasOakLeaves !== undefined ? Boolean(options.hasOakLeaves) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, crownHeight, hasOakLeaves, openAmount, nightMode, scale: S });

    const PALETTES = {
        metro_navy: {
            cloth: '#203354',
            band: '#16233A',
            visor: '#14181F',
            hardware: '#D4A24C',
            sweatband: '#5A3A22',
            liner: '#273042',
            piping: '#D4A24C',
            emissive: '#00E5FF'
        },
        ceremonial_white: {
            cloth: '#EEF3F8',
            band: '#1B2D4F',
            visor: '#151921',
            hardware: '#E0B256',
            sweatband: '#6B4528',
            liner: '#33415C',
            piping: '#E0B256',
            emissive: '#FF9E2C'
        },
        tactical_noir: {
            cloth: '#2B313B',
            band: '#1C2028',
            visor: '#12151B',
            hardware: '#B8C4D0',
            sweatband: '#3E2B1E',
            liner: '#1E222B',
            piping: '#7F8FA6',
            emissive: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.metro_navy;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('hat', {
        headH: 0.42,
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth,
        hairVolume: 1.0
    });

    const rInnerXVal = Math.max(0.195, clr.innerRx || 0.205) * S;
    const rInnerZVal = Math.max(0.202, clr.innerRz || 0.214) * S;
    const wallThickVal = 0.018 * S;
    const rBandXVal = rInnerXVal + wallThickVal;
    const rBandZVal = rInnerZVal + wallThickVal;
    const ovalRatioVal = rBandZVal / rBandXVal;

    const L = strictLayout({
        S,
        rInnerX: rInnerXVal,
        rInnerZ: rInnerZVal,
        wallThick: wallThickVal,
        rBandX: rBandXVal,
        rBandZ: rBandZVal,
        ovalRatio: ovalRatioVal,
        bandH: 0.068 * S,
        crownH: 0.132 * S * crownHeight,
        crownTopScale: 1.24,
        crownPitchRad: -0.14,
        visorLen: 0.125 * S,
        visorDropY: 0.028 * S,
        buttonY: 0.024 * S,
        buttonZ: rBandZVal * 0.14,
        badgeW: 0.072 * S,
        badgeH: 0.082 * S,
        badgeD: 0.016 * S,
        hasOakLeaves
    });

    const matCloth = makeMat('mat_cap_cloth', 'primary_surface', {
        color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold', normalScale: 0.45
    });
    const matBand = makeMat('mat_cap_band', 'secondary_trim', {
        color: pal.band, roughness: 0.74, metalness: 0.04, microKind: 'cloth_fold', normalScale: 0.55
    });
    const matVisor = makeMat('mat_cap_visor', 'secondary_trim', {
        color: pal.visor, roughness: 0.14, metalness: 0.08,
        clearcoat: 0.85, clearcoatRoughness: 0.12, surfaceFinish: 'glossy'
    });
    const matHardware = makeMat('mat_cap_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matPiping = makeMat('mat_cap_piping', 'metal_hardware', {
        color: pal.piping, roughness: 0.34, metalness: 0.48, hdrMetalness: 0.82
    });
    const matSweatband = makeMat('mat_cap_sweatband', 'cloth_accent', {
        color: pal.sweatband, roughness: 0.70, metalness: 0.03, microKind: 'leather', normalScale: 0.40
    });
    const matLiner = makeMat('mat_cap_liner', 'cloth_accent', {
        color: pal.liner, roughness: 0.52, metalness: 0.04, microKind: 'cloth_fold'
    });
    const matEmissive = makeMat('mat_cap_emissive', 'emissive_core', {
        color: pal.emissive, roughness: 0.12, metalness: 0.10,
        emissive: pal.emissive, emissiveIntensity: nightMode ? 1.35 : 0.14,
        dayEmissive: pal.emissive, dayEmissiveIntensity: 0.14,
        nightEmissive: pal.emissive, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matBadgeDecal = makeCanvasDecal('mat_badge_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.52;
        ctx.fillStyle = '#182744';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.34, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#F2C96B';
        ctx.lineWidth = w * 0.035;
        ctx.stroke();

        ctx.fillStyle = '#F5D076';
        ctx.beginPath();
        for (let i = 0; i < 10; i++) {
            const r = i % 2 === 0 ? w * 0.20 : w * 0.085;
            const a = (i * Math.PI) / 5 - Math.PI / 2;
            const px = cx + Math.cos(a) * r;
            const py = cy + Math.sin(a) * r;
            if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#FFF6E5';
        ctx.font = `bold ${Math.round(w * 0.105)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('POLICE', cx, h * 0.16, w * 0.72);
        ctx.font = `bold ${Math.round(w * 0.085)}px sans-serif`;
        ctx.fillText('DEPT', cx, h * 0.86, w * 0.58);
    }, {
        size: 512, roughness: 0.30, metalness: 0.35,
        dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
        nightEmissive: pal.emissive, nightEmissiveIntensity: 0.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.metro_navy;
        if (matByName.mat_cap_cloth) matByName.mat_cap_cloth.color.set(p.cloth);
        if (matByName.mat_cap_band) matByName.mat_cap_band.color.set(p.band);
        if (matByName.mat_cap_visor) matByName.mat_cap_visor.color.set(p.visor);
        if (matByName.mat_cap_hardware) matByName.mat_cap_hardware.color.set(p.hardware);
        if (matByName.mat_cap_piping) matByName.mat_cap_piping.color.set(p.piping);
        if (matByName.mat_cap_sweatband) matByName.mat_cap_sweatband.color.set(p.sweatband);
        if (matByName.mat_cap_liner) matByName.mat_cap_liner.color.set(p.liner);
        if (matByName.mat_cap_emissive) {
            matByName.mat_cap_emissive.color.set(p.emissive);
            setDayEmissive(matByName.mat_cap_emissive, p.emissive, 0.14);
            setNightEmissive(matByName.mat_cap_emissive, p.emissive, 1.35);
        }
        if (matByName.mat_badge_decal) {
            setDayEmissive(matByName.mat_badge_decal, '#000000', 0.0);
            setNightEmissive(matByName.mat_badge_decal, p.emissive, 0.45);
        }
    });

    const segRadial = lodSeg(36, 20);

    // 1. Hollow Host-Conformed Cap Band + Sweatband + Recessed Interior Dome
    const bandProfile = [
        [L.rInnerX, 0],
        [L.rBandX - 0.004 * S, 0],
        [L.rBandX, 0.005 * S],
        [L.rBandX, L.bandH - 0.004 * S],
        [L.rBandX - 0.003 * S, L.bandH],
        [L.rInnerX + 0.002 * S, L.bandH],
        [L.rInnerX, L.bandH - 0.006 * S],
        [L.rInnerX, 0.004 * S],
        [L.rInnerX, 0]
    ];
    const bandMesh = markNamedPart(makeMesh('cap_band_outer', makeLatheProfile(bandProfile, segRadial, [1, 1, L.ovalRatio]), matBand));
    animGroup.add(bandMesh);

    const sweatProfile = [
        [L.rInnerX - 0.003 * S, 0.003 * S],
        [L.rInnerX + 0.003 * S, 0.003 * S],
        [L.rInnerX + 0.003 * S, 0.032 * S],
        [L.rInnerX - 0.003 * S, 0.032 * S],
        [L.rInnerX - 0.003 * S, 0.003 * S]
    ];
    const sweatMesh = markNamedPart(makeMesh('cap_sweatband_liner', makeLatheProfile(sweatProfile, segRadial, [1, 1, L.ovalRatio]), matSweatband));
    animGroup.add(sweatMesh);

    const innerDomeProfile = [
        [0, L.bandH + 0.022 * S],
        [L.rInnerX * 0.55, L.bandH + 0.018 * S],
        [L.rInnerX * 0.92, L.bandH + 0.006 * S],
        [L.rInnerX + 0.004 * S, L.bandH - 0.008 * S],
        [L.rInnerX + 0.004 * S, L.bandH - 0.016 * S],
        [0, L.bandH + 0.012 * S]
    ];
    const innerDomeMesh = makeMesh('cap_inner_dome', makeLatheProfile(innerDomeProfile, segRadial, [1, 1, L.ovalRatio]), matLiner);
    animGroup.add(innerDomeMesh);

    // Band trim piping rings & center raised stripe
    const makeBandRingPoints = (rX, rZ, yPos, count) => {
        const pts = [];
        for (let i = 0; i < count; i++) {
            const a = (i / count) * Math.PI * 2;
            pts.push([Math.cos(a) * rX, yPos, Math.sin(a) * rZ]);
        }
        return pts;
    };
    const pipeTop = makeMesh('cap_band_piping_top', makeTaperedTube(
        makeBandRingPoints(L.rBandX + 0.002 * S, L.rBandZ + 0.002 * S, L.bandH - 0.007 * S, 36),
        0.0042 * S, 36, 8, { closed: true }
    ), matPiping);
    const pipeBot = makeMesh('cap_band_piping_bot', makeTaperedTube(
        makeBandRingPoints(L.rBandX + 0.002 * S, L.rBandZ + 0.002 * S, 0.010 * S, 36),
        0.0038 * S, 36, 8, { closed: true }
    ), matPiping);
    const bandCenterStripe = makeMesh('cap_band_center_trim', makeTaperedTube(
        makeBandRingPoints(L.rBandX + 0.003 * S, L.rBandZ + 0.003 * S, L.bandH * 0.50, 36),
        0.0055 * S, 36, 8, { closed: true, profile: 'strap', aspect: 1.8, normalHint: [0, 1, 0] }
    ), matHardware);
    animGroup.add(pipeTop, pipeBot, bandCenterStripe);

    // 2. Sculpted Peaked Saucer Crown (Pitched backward -X so front rises into officer peak)
    const crownGroup = makeGroup('cap_crown_group');
    crownGroup.position.set(0, L.bandH - 0.014 * S, 0.006 * S);
    crownGroup.rotation.x = L.crownPitchRad;
    animGroup.add(crownGroup);

    const rCrownBase = L.rBandX - 0.002 * S;
    const rCrownTop = L.rBandX * L.crownTopScale;
    const crownProfile = [
        [0, 0],
        [rCrownBase, 0],
        [rCrownBase * 1.03, L.crownH * 0.18],
        [rCrownBase * 1.14, L.crownH * 0.52],
        [rCrownTop, L.crownH * 0.78],
        [rCrownTop * 0.985, L.crownH * 0.87],
        [rCrownTop * 0.86, L.crownH * 0.94],
        [rCrownTop * 0.52, L.crownH * 0.985],
        [0, L.crownH]
    ];
    const crownMesh = markNamedPart(makeMesh('cap_crown_body', makeLatheProfile(crownProfile, segRadial, [1, 1, L.ovalRatio]), matCloth));
    crownGroup.add(crownMesh);

    const crownWelt = makeMesh('cap_crown_welt', makeTaperedTube(
        makeBandRingPoints(rCrownTop * 0.995, rCrownTop * L.ovalRatio * 0.995, L.crownH * 0.83, 40),
        0.0052 * S, 40, 8, { closed: true }
    ), matPiping);
    crownGroup.add(crownWelt);

    const topBtnProfile = [
        [0, 0],
        [0.016 * S, 0],
        [0.017 * S, 0.005 * S],
        [0.011 * S, 0.010 * S],
        [0, 0.011 * S]
    ];
    const topBtn = makeMesh('cap_top_crown_button', makeLatheProfile(topBtnProfile, 16), matBand);
    topBtn.position.set(0, L.crownH - 0.003 * S, 0);
    crownGroup.add(topBtn);

    // Side ventilation grommets on crown flanks
    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        for (const [idx, zOff] of [-0.032 * S, 0.022 * S].entries()) {
            const gromProfile = [
                [0.004 * S, 0],
                [0.010 * S, 0],
                [0.010 * S, 0.005 * S],
                [0.005 * S, 0.006 * S],
                [0.004 * S, 0.002 * S],
                [0.004 * S, 0]
            ];
            const grom = makeMesh(`cap_vent_grommet_${sideTag}${idx + 1}`, makeLatheProfile(gromProfile, 14), matHardware);
            grom.position.set(sgn * (rCrownBase * 1.07), L.crownH * 0.34, zOff);
            grom.rotation.z = -sgn * (Math.PI * 0.5 - 0.22);
            crownGroup.add(grom);
        }
    }

    // 3. Arched Patent-Leather Visor Brim (Watertight Lofted Crescent)
    const makeVisorSection = (halfW, archDrop, thick) => {
        const pts = [];
        const steps = 8;
        for (let i = 0; i <= steps; i++) {
            const u = -1 + (2 * i) / steps;
            const x = u * halfW;
            const y = -archDrop * u * u + thick * 0.5;
            pts.push([x, y]);
        }
        for (let i = steps; i >= 0; i--) {
            const u = -1 + (2 * i) / steps;
            const x = u * halfW;
            const y = -archDrop * u * u - thick * 0.5;
            pts.push([x, y]);
        }
        return pts;
    };
    const visorZ0 = L.rBandZ * 0.56;
    const visorPath = [
        [0, 0.014 * S, visorZ0],
        [0, 0.008 * S, L.rBandZ * 0.92],
        [0, -0.004 * S, L.rBandZ + L.visorLen * 0.45],
        [0, -0.018 * S, L.rBandZ + L.visorLen * 0.82],
        [0, -L.visorDropY, L.rBandZ + L.visorLen]
    ];
    const visorStations = [
        { t: 0.0, profile: makeVisorSection(L.rBandX * 0.92, 0.036 * S, 0.012 * S) },
        { t: 0.28, profile: makeVisorSection(L.rBandX * 0.90, 0.038 * S, 0.011 * S) },
        { t: 0.62, profile: makeVisorSection(L.rBandX * 0.74, 0.030 * S, 0.009 * S) },
        { t: 0.88, profile: makeVisorSection(L.rBandX * 0.44, 0.016 * S, 0.007 * S) },
        { t: 1.0, profile: makeVisorSection(L.rBandX * 0.14, 0.004 * S, 0.005 * S) }
    ];
    const visorMesh = markNamedPart(makeMesh('cap_visor_brim', makeLoftSurface(visorPath, visorStations, {
        tubularSeg: 18, radialSeg: 18, normalHint: [1, 0, 0], binormalHint: [0, 1, 0]
    }), matVisor));
    animGroup.add(visorMesh);

    // Visor outer lip trim beading
    const lipPts = [];
    for (let i = 0; i <= 16; i++) {
        const a = -Math.PI * 0.44 + (i / 16) * Math.PI * 0.88;
        const x = Math.sin(a) * (L.rBandX * 0.92);
        const fwd = Math.cos(a);
        const z = L.rBandZ * 0.86 + fwd * (L.visorLen + L.rBandZ * 0.14);
        const y = 0.004 * S - fwd * (L.visorDropY + 0.004 * S) - Math.pow(Math.sin(a), 2) * 0.026 * S;
        lipPts.push([x, y, z]);
    }
    const visorBead = makeMesh('cap_visor_edge_bead', makeTaperedTube(lipPts, 0.0042 * S, 20, 8), matVisor);
    animGroup.add(visorBead);

    // Optional Commander Oak-Leaf Visor Embroidery (Structure Knob)
    if (L.hasOakLeaves) {
        for (const sgn of [-1, 1]) {
            const sideTag = sgn > 0 ? 'l' : 'r';
            const stemPts = [
                [sgn * 0.018 * S, -0.021 * S, L.rBandZ + L.visorLen * 0.84],
                [sgn * 0.068 * S, -0.012 * S, L.rBandZ + L.visorLen * 0.62],
                [sgn * 0.118 * S, -0.004 * S, L.rBandZ + L.visorLen * 0.30],
                [sgn * 0.150 * S, 0.002 * S, L.rBandZ * 0.94]
            ];
            const stem = makeMesh(`cap_oak_stem_${sideTag}`, makeTaperedTube(stemPts, [0.0025 * S, 0.0045 * S, 0.0040 * S, 0.0030 * S], 12, 6), matHardware);
            animGroup.add(stem);

            const leafAnchors = [
                { p: [sgn * 0.044 * S, -0.015 * S, L.rBandZ + L.visorLen * 0.72], yaw: sgn * 0.55 },
                { p: [sgn * 0.088 * S, -0.008 * S, L.rBandZ + L.visorLen * 0.48], yaw: sgn * 0.82 },
                { p: [sgn * 0.128 * S, -0.002 * S, L.rBandZ + L.visorLen * 0.20], yaw: sgn * 1.05 }
            ];
            const leafPts = [
                [0, -0.014 * S],
                [0.009 * S, -0.005 * S],
                [0.006 * S, 0.007 * S],
                [0, 0.016 * S],
                [-0.006 * S, 0.007 * S],
                [-0.009 * S, -0.005 * S]
            ];
            leafAnchors.forEach((lf, idx) => {
                const leafMesh = makeMesh(`cap_oak_leaf_${sideTag}${idx + 1}`, makeBeveledExtrude(leafPts, 0.0038 * S, 0.0012 * S), matHardware);
                leafMesh.position.set(lf.p[0], lf.p[1], lf.p[2]);
                leafMesh.rotation.set(Math.PI * 0.5 + 0.16, 0, lf.yaw);
                animGroup.add(leafMesh);
            });
        }
    }

    // 4. Sculpted Front Metallic Police Shield Badge + High-Res Decal + Night Status Pip
    const frontBacking = makeMesh('cap_front_stay_backing', makeRoundedBox(0.088 * S, 0.088 * S, 0.024 * S, 0.008 * S, 2, 2.3), matBand);
    frontBacking.position.set(0, L.bandH + 0.044 * S, L.rBandZ * 0.99);
    frontBacking.rotation.x = -0.10;
    animGroup.add(frontBacking);

    const shieldPts = [
        [0, L.badgeH * 0.52],
        [L.badgeW * 0.34, L.badgeH * 0.44],
        [L.badgeW * 0.50, L.badgeH * 0.26],
        [L.badgeW * 0.46, -L.badgeH * 0.14],
        [L.badgeW * 0.26, -L.badgeH * 0.38],
        [0, -L.badgeH * 0.52],
        [-L.badgeW * 0.26, -L.badgeH * 0.38],
        [-L.badgeW * 0.46, -L.badgeH * 0.14],
        [-L.badgeW * 0.50, L.badgeH * 0.26],
        [-L.badgeW * 0.34, L.badgeH * 0.44]
    ];
    const badgeShield = markNamedPart(makeMesh('cap_badge_shield', makeBeveledExtrude(shieldPts, L.badgeD, 0.0035 * S, { cornerRadius: 0.005 * S }), matHardware));
    badgeShield.position.set(0, L.bandH + 0.048 * S, L.rBandZ * 1.03);
    badgeShield.rotation.x = -0.10;
    animGroup.add(badgeShield);

    const badgeCrestBoss = makeMesh('cap_badge_star_boss', makeRoundedBox(0.024 * S, 0.014 * S, 0.010 * S, 0.004 * S, 2, 2.4), matHardware);
    badgeCrestBoss.position.set(0, L.badgeH * 0.50, L.badgeD * 0.45);
    badgeShield.add(badgeCrestBoss);

    mountSurfaceDecal('cap_badge_decal', badgeShield, matBadgeDecal, [L.badgeW * 0.80, L.badgeH * 0.80], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: badgeShield
    });

    const nightPip = makeMesh('cap_night_brow_pip', makeRoundedBox(0.046 * S, 0.007 * S, 0.008 * S, 0.0025 * S, 2, 2.4), matEmissive, false);
    nightPip.position.set(0, L.bandH * 0.72, L.rBandZ + 0.004 * S);
    animGroup.add(nightPip);

    // 5. Side Uniform Buttons & Articulated Chinstrap Pivot (Zeroed Rest Pose)
    const btnProfile = [
        [0, 0],
        [0.013 * S, 0],
        [0.014 * S, 0.004 * S],
        [0.011 * S, 0.009 * S],
        [0, 0.011 * S]
    ];
    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        const btn = markNamedPart(makeMesh(`cap_button_${sideTag}`, makeLatheProfile(btnProfile, 16), matHardware));
        btn.position.set(sgn * (L.rBandX - 0.002 * S), L.buttonY, L.buttonZ);
        btn.rotation.z = -sgn * Math.PI * 0.5;
        animGroup.add(btn);
    }

    const chinstrapPivot = markNamedPart(mountPivotAtLocal('chinstrap_pivot', animGroup, [0, L.buttonY, L.buttonZ], {
        role: 'chinstrap_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 85] }, defaultOpenRatio: openAmount
    }));
    const chinstrapOffset = makeOffsetGroup(chinstrapPivot, 'chinstrap_offset', { rot: [openAmount * 1.25, 0, 0] });

    const strapPts = [];
    for (let i = 0; i <= 18; i++) {
        const a = -Math.PI * 0.5 + (i / 18) * Math.PI;
        const x = Math.sin(a) * (L.rBandX + 0.005 * S);
        const z = Math.cos(a) * (L.rBandZ - L.buttonZ + 0.010 * S);
        const y = Math.cos(a) * 0.006 * S;
        strapPts.push([x, y, z]);
    }
    const chinstrapCord = markNamedPart(makeMesh('cap_chinstrap_cord', makeTaperedTube(strapPts, 0.0068 * S, 24, 10, {
        profile: 'strap', aspect: 1.35, normalHint: [0, 1, 0]
    }), matHardware));
    chinstrapOffset.add(chinstrapCord);

    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        const keeper = makeMesh(`cap_chinstrap_slider_${sideTag}`, makeRoundedBox(0.012 * S, 0.016 * S, 0.014 * S, 0.003 * S, 2, 2.3), matPiping);
        keeper.position.set(sgn * (L.rBandX * 0.42), 0.005 * S, (L.rBandZ - L.buttonZ + 0.010 * S) * 0.91);
        keeper.rotation.y = sgn * 0.42;
        chinstrapOffset.add(keeper);
    }

    // 6. Back-3/4 Tailored Rear Seam Strap & Buckle
    const rearStrap = makeMesh('cap_rear_seam_strap', makeRoundedBox(0.022 * S, L.bandH * 0.90, 0.012 * S, 0.004 * S, 2, 2.3), matBand);
    rearStrap.position.set(0, L.bandH * 0.50, -(L.rBandZ - 0.001 * S));
    const rearBuckle = makeMesh('cap_rear_buckle', makeRoundedBox(0.028 * S, 0.020 * S, 0.010 * S, 0.003 * S, 2, 2.4), matHardware);
    rearBuckle.position.set(0, L.bandH * 0.46, -(L.rBandZ + 0.004 * S));
    animGroup.add(rearStrap, rearBuckle);

    // 7. Standard Wearable Socket & Analytical Colliders
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], {
        provides: 'hat',
        hairOcclusion: 'flatten_crown'
    });
    addCollider({
        name: 'col_cap_crown',
        type: 'box',
        parentNode: animGroup,
        center: [0, (L.bandH + L.crownH) * 0.5, 0],
        halfExtents: [L.rBandX * 1.20, (L.bandH + L.crownH) * 0.52, L.rBandZ * 1.22],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_cap_visor',
        type: 'box',
        parentNode: animGroup,
        center: [0, -0.006 * S, L.rBandZ + L.visorLen * 0.45],
        rot: [0.22, 0, 0],
        halfExtents: [L.rBandX * 0.88, 0.016 * S, L.visorLen * 0.56],
        layer: 'equipment'
    });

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