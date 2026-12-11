// Asset: bomber_jacket | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Archetype: wearable_accessory (#5) | Rig: handheld_showcase | Pivot: attach-point
export const meta = {
    id: 'bomber_jacket',
    name: 'Aviator Bomber Jacket',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'handheld_showcase',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.44, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_torso', 'zippable_front'],
    sceneTags: ['bomber_jacket', 'jacket', 'wearable', 'aviator', 'streetwear', 'outerwear'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ma1_olive', options: ['ma1_olive', 'varsity_crimson', 'cyber_midnight'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.2, step: 0.05 },
        sleeveBulk: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 },
        openAmount: { type: 'number', group: 'state', default: 0.25, min: 0.0, max: 1.0, step: 0.25 },
        hasFlightPatches: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic MA-1 Olive', values: { colorway: 'ma1_olive', fitClearance: 1.0, sleeveBulk: 1.0, openAmount: 0.25, hasFlightPatches: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Clean Minimal Fit', values: { colorway: 'ma1_olive', fitClearance: 0.9, sleeveBulk: 0.85, openAmount: 0.0, hasFlightPatches: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Oversized Varsity', values: { colorway: 'varsity_crimson', fitClearance: 1.2, sleeveBulk: 1.25, openAmount: 0.5, hasFlightPatches: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Cyber Street', values: { colorway: 'cyber_midnight', fitClearance: 1.05, sleeveBulk: 1.1, openAmount: 0.75, hasFlightPatches: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Unzipped Stealth', values: { colorway: 'cyber_midnight', fitClearance: 1.1, sleeveBulk: 0.95, openAmount: 1.0, hasFlightPatches: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['aviator_goggles', 'tactical_flight_helmet', 'streetwear_backpack', 'cargo_utility_belt'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeGroup, makeOffsetGroup, makeMat, makeMesh, mountPivotAtLocal,
        makeRoundedBox, makeTaperedTube, createHumanoidTorsoSpec, makeConformedGarmentShell,
        inferEquipmentRoleProfile, evalWearableClearance, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ma1_olive', 'varsity_crimson', 'cyber_midnight'], 'ma1_olive');
    const fitClearance = clamp(options.fitClearance, 0.9, 1.2, 1.0);
    const sleeveBulk = clamp(options.sleeveBulk, 0.85, 1.25, 1.0);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.25);
    const hasFlightPatches = options.hasFlightPatches !== undefined ? Boolean(options.hasFlightPatches) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, sleeveBulk, openAmount, hasFlightPatches, nightMode, scale: S });

    const PALETTES = {
        ma1_olive: {
            shell: '#4B5B42', sleeve: '#4B5B42', lining: '#E56724', knit: '#2F382B',
            stripe: '#D4A24C', hardware: '#D4A24C', patch: '#5A3A22', tag: '#C93B4B', glow: '#FF9E2C'
        },
        varsity_crimson: {
            shell: '#B83242', sleeve: '#F2E7D3', lining: '#3A414A', knit: '#2C3038',
            stripe: '#FFF6E5', hardware: '#D4A24C', patch: '#5A3A22', tag: '#D4A24C', glow: '#FF9E2C'
        },
        cyber_midnight: {
            shell: '#2B3342', sleeve: '#232A36', lining: '#1F4B5E', knit: '#1C2029',
            stripe: '#00E5FF', hardware: '#B8C4D0', patch: '#3A414A', tag: '#FF3B6B', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.ma1_olive;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('cape_gear', { fitClearance, buildWidth: roleProfile.hostBuildWidth, pauldronsTier: 1 });

    const L = strictLayout({
        S,
        fitClearance,
        sleeveBulk,
        openAmount,
        hasFlightPatches,
        torsoH: 0.48 * S,
        torsoOriginY: -0.24 * S,
        chestRx: Math.max(0.185 * S, (clr.torsoHalfW || 0.185) * S * 0.96) * fitClearance,
        chestRz: Math.max(0.125 * S, (clr.torsoDepth || 0.24) * 0.5 * S * 0.98) * fitClearance,
        shellClearance: 0.020 * S * fitClearance,
        shellThick: 0.024 * S,
        liningClearance: 0.008 * S * fitClearance,
        liningThick: 0.009 * S,
        openFrontDeg: 7 + openAmount * 22,
        lapelFlare: 0.006 * S + openAmount * 0.016 * S,
        zipTravel: 0.30 * S,
        shoulderY: 0.405 * S,
        wristY: -0.055 * S,
        sleeveOutX: 0.255 * S,
        sleeveFwdZ: 0.095 * S,
        rShoulder: 0.078 * S * sleeveBulk,
        rBicep: 0.088 * S * sleeveBulk,
        rElbow: 0.078 * S * sleeveBulk,
        rForearm: 0.064 * S * sleeveBulk,
        rWrist: 0.044 * S * sleeveBulk,
        rCollarTube: 0.024 * S,
        rWaistTube: 0.028 * S,
        rSnap: 0.011 * S,
        rPen: 0.0075 * S
    });

    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH,
        buildWidth: roleProfile.hostBuildWidth * fitClearance,
        chestRx: L.chestRx,
        chestRz: L.chestRz,
        waistTuck: 0.86,
        hipFlare: 0.94,
        lordosisArch: 0.012 * S
    });

    const matShell = makeMat('mat_jacket_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.44, metalness: 0.06, microKind: 'cloth_fold'
    });
    const matSleeve = makeMat('mat_jacket_sleeve', 'primary_surface', {
        color: pal.sleeve, roughness: 0.46, metalness: 0.05, microKind: 'cloth_fold'
    });
    const matLining = makeMat('mat_jacket_lining', 'cloth_accent', {
        color: pal.lining, roughness: 0.56, metalness: 0.04, microKind: 'cloth_fold'
    });
    const matKnit = makeMat('mat_rib_knit', 'secondary_trim', {
        color: pal.knit, roughness: 0.88, metalness: 0.02, microKind: 'cloth'
    });
    const matStripe = makeMat('mat_knit_stripe', 'secondary_trim', {
        color: pal.stripe, roughness: 0.80, metalness: 0.04, microKind: 'cloth'
    });
    const matHardware = makeMat('mat_zipper_metal', 'metal_hardware', {
        color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matPatch = makeMat('mat_patch_leather', 'cloth_accent', {
        color: pal.patch, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matTag = makeMat('mat_flight_tag', 'cloth_accent', {
        color: pal.tag, roughness: 0.76, metalness: 0.02, microKind: 'cloth'
    });
    const matPiping = makeMat('mat_piping_glow', 'emissive_core', {
        color: pal.glow, roughness: 0.22, metalness: 0.20,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.35 : 0.0,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.0,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const chestDecalMat = makeCanvasDecal('mat_chest_patch_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = '#252B33';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.41, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#FF9E2C';
        ctx.beginPath();
        for (let i = 0; i < 10; i++) {
            const ang = (i * Math.PI) / 5 - Math.PI * 0.5;
            const rad = i % 2 === 0 ? w * 0.23 : w * 0.10;
            const px = cx + Math.cos(ang) * rad;
            const py = cy + Math.sin(ang) * rad;
            if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = `bold ${Math.round(w * 0.11)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SQ-07', cx, cy + w * 0.28, w * 0.62);
    }, { size: 256, clipCircle: true, roughness: 0.72, metalness: 0.05 });

    const backDecalMat = makeCanvasDecal('mat_back_emblem_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1E232B';
        ctx.beginPath();
        ctx.moveTo(cx, h * 0.08);
        ctx.lineTo(w * 0.88, h * 0.24);
        ctx.lineTo(w * 0.80, h * 0.72);
        ctx.lineTo(cx, h * 0.92);
        ctx.lineTo(w * 0.20, h * 0.72);
        ctx.lineTo(w * 0.12, h * 0.24);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.036;
        ctx.stroke();
        ctx.fillStyle = '#D4A24C';
        for (const dir of [-1, 1]) {
            ctx.beginPath();
            ctx.moveTo(cx, cy - h * 0.06);
            ctx.lineTo(cx + dir * w * 0.30, cy - h * 0.18);
            ctx.lineTo(cx + dir * w * 0.24, cy + h * 0.05);
            ctx.lineTo(cx, cy + h * 0.08);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#FFF6E5';
        ctx.font = `bold ${Math.round(w * 0.12)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('AERO', cx, h * 0.72, w * 0.58);
    }, { size: 512, roughness: 0.70, metalness: 0.06 });

    const tagDecalMat = makeCanvasDecal('mat_flight_tag_decal', (ctx, w, h) => {
        ctx.fillStyle = '#C93B4B';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = h * 0.08;
        ctx.strokeRect(w * 0.05, h * 0.12, w * 0.90, h * 0.76);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = `bold ${Math.round(h * 0.42)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('FLIGHT', w * 0.5, h * 0.52, w * 0.80);
    }, { width: 256, height: 96, roughness: 0.78, metalness: 0.02 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ma1_olive;
        if (matByName.mat_jacket_shell) matByName.mat_jacket_shell.color.set(p.shell);
        if (matByName.mat_jacket_sleeve) matByName.mat_jacket_sleeve.color.set(p.sleeve);
        if (matByName.mat_jacket_lining) matByName.mat_jacket_lining.color.set(p.lining);
        if (matByName.mat_rib_knit) matByName.mat_rib_knit.color.set(p.knit);
        if (matByName.mat_knit_stripe) matByName.mat_knit_stripe.color.set(p.stripe);
        if (matByName.mat_zipper_metal) matByName.mat_zipper_metal.color.set(p.hardware);
        if (matByName.mat_patch_leather) matByName.mat_patch_leather.color.set(p.patch);
        if (matByName.mat_flight_tag) matByName.mat_flight_tag.color.set(p.tag);
        if (matByName.mat_piping_glow) {
            matByName.mat_piping_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_piping_glow, p.glow, 0.0);
            setNightEmissive(matByName.mat_piping_glow, p.glow, 1.35);
        }
    });

    const jacketRoot = markNamedPart(makeGroup('jacket_body_root'));
    jacketRoot.position.set(0, L.torsoOriginY, 0);
    animGroup.add(jacketRoot);

    const outerGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, L.torsoH - 0.015 * S, {
        segY: 16, segA: 32, openFrontDeg: L.openFrontDeg,
        clearance: L.shellClearance, thickness: L.shellThick,
        hemFlare: 0.006 * S, lapelFlare: L.lapelFlare
    });
    const outerShellMesh = markNamedPart(makeMesh('jacket_torso_shell', outerGeo, matShell));
    jacketRoot.add(outerShellMesh);

    const liningGeo = makeConformedGarmentShell(torsoSpec, 0.065 * S, L.torsoH - 0.018 * S, {
        segY: 12, segA: 24, openFrontDeg: Math.max(5, L.openFrontDeg - 2),
        clearance: L.liningClearance, thickness: L.liningThick,
        hemFlare: 0.004 * S, lapelFlare: L.lapelFlare * 0.5, registerLayer: false
    });
    jacketRoot.add(markNamedPart(makeMesh('jacket_inner_lining', liningGeo, matLining)));

    const buildOpenRingPoints = (yVal, radOffset, openDeg, steps) => {
        const sl = torsoSpec.evalAtY(yVal);
        const startRad = THREE.MathUtils.degToRad(openDeg * 0.5);
        const span = Math.PI * 2 - startRad * 2;
        const pts = [];
        for (let i = 0; i <= steps; i++) {
            const a = startRad + (span * i) / steps;
            pts.push([
                (sl.rx + radOffset) * Math.sin(a),
                yVal,
                sl.cz + (sl.rz + radOffset) * Math.cos(a)
            ]);
        }
        return pts;
    };

    const waistPts = buildOpenRingPoints(0.035 * S, L.shellClearance + L.shellThick * 0.35, L.openFrontDeg + 2, 28);
    jacketRoot.add(markNamedPart(makeMesh('jacket_waistband_knit', makeTaperedTube(waistPts, L.rWaistTube, 28, 10, { profile: 'd_trim', aspect: 1.35, normalHint: [0, 1, 0] }), matKnit)));

    const waistStripePts = buildOpenRingPoints(0.035 * S, L.shellClearance + L.shellThick * 0.58 + 0.012 * S, L.openFrontDeg + 4, 24);
    jacketRoot.add(makeMesh('jacket_waistband_stripe', makeTaperedTube(waistStripePts, 0.007 * S, 24, 6), matStripe));

    const collarPts = buildOpenRingPoints(L.torsoH + 0.008 * S, L.shellClearance + L.shellThick * 0.22, Math.max(26, L.openFrontDeg + 18), 24);
    jacketRoot.add(markNamedPart(makeMesh('jacket_rib_collar', makeTaperedTube(collarPts, L.rCollarTube, 24, 10, { profile: 'd_trim', aspect: 1.45, normalHint: [0, 1, 0] }), matKnit)));

    const collarStripePts = buildOpenRingPoints(L.torsoH + 0.018 * S, L.shellClearance + L.shellThick * 0.42 + 0.008 * S, Math.max(28, L.openFrontDeg + 20), 22);
    jacketRoot.add(makeMesh('jacket_collar_stripe', makeTaperedTube(collarStripePts, 0.0055 * S, 22, 6), matStripe));

    const halfOpenRad = THREE.MathUtils.degToRad(L.openFrontDeg * 0.5);
    const frontTopSl = torsoSpec.evalAtY(L.torsoH - 0.03 * S);
    const frontMidSl = torsoSpec.evalAtY(L.torsoH * 0.52);
    const frontBotSl = torsoSpec.evalAtY(0.055 * S);
    const zipOff = L.shellClearance + L.shellThick + 0.004 * S;

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const railPts = [
            [sgn * (frontBotSl.rx + zipOff) * Math.sin(halfOpenRad), 0.045 * S, frontBotSl.cz + (frontBotSl.rz + zipOff) * Math.cos(halfOpenRad)],
            [sgn * (frontMidSl.rx + zipOff + L.lapelFlare * 0.35) * Math.sin(halfOpenRad * 1.08), L.torsoH * 0.52, frontMidSl.cz + (frontMidSl.rz + zipOff + L.lapelFlare * 0.35) * Math.cos(halfOpenRad * 1.08)],
            [sgn * (frontTopSl.rx + zipOff + L.lapelFlare * 0.7) * Math.sin(halfOpenRad * 1.15), L.torsoH - 0.025 * S, frontTopSl.cz + (frontTopSl.rz + zipOff + L.lapelFlare * 0.7) * Math.cos(halfOpenRad * 1.15)]
        ];
        jacketRoot.add(makeMesh(`jacket_zipper_rail_${side}`, makeTaperedTube(railPts, 0.0075 * S, 12, 6, { profile: 'rect' }), matHardware));
    }

    const stormFlap = makeMesh('jacket_storm_flap', makeRoundedBox(0.036 * S, L.torsoH - 0.09 * S, 0.012 * S, 0.004 * S, 2, 2.3), matShell);
    stormFlap.position.set(0.014 * S, L.torsoH * 0.50, frontMidSl.cz + frontMidSl.rz + L.shellClearance + L.shellThick * 0.35);
    jacketRoot.add(stormFlap);

    const zipTopZ = frontTopSl.cz + (frontTopSl.rz + zipOff + 0.008 * S) * Math.cos(halfOpenRad);
    const zipperPivot = markNamedPart(mountPivotAtLocal('zipper_pull_pivot', jacketRoot, [0, L.torsoH - 0.055 * S, zipTopZ], {
        role: 'zipper_slide', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-L.zipTravel, 0] }, defaultOpenRatio: openAmount
    }));
    const zipperOffset = makeOffsetGroup(zipperPivot, 'zipper_pull_offset', [0, 0, 0], [0, -openAmount * L.zipTravel, 0]);
    const zipSlider = makeMesh('zipper_slider_body', makeRoundedBox(0.022 * S, 0.026 * S, 0.016 * S, 0.005 * S, 2, 2.4), matHardware);
    const zipTab = makeMesh('zipper_pull_tab', makeRoundedBox(0.014 * S, 0.038 * S, 0.006 * S, 0.0025 * S, 2, 2.3), matHardware);
    zipTab.position.set(0, -0.026 * S, 0.009 * S);
    zipTab.rotation.x = -0.22;
    const zipCord = makeMesh('zipper_paracord_pull', makeTaperedTube([[0, -0.042 * S, 0.012 * S], [0, -0.072 * S, 0.018 * S]], [0.005 * S, 0.0065 * S], 6, 6), matTag);
    zipperOffset.add(zipSlider, zipTab, zipCord);

    const pocketSl = torsoSpec.evalAtY(0.16 * S);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const pAng = sgn * THREE.MathUtils.degToRad(34);
        const pRadX = pocketSl.rx + L.shellClearance + L.shellThick * 0.92;
        const pRadZ = pocketSl.rz + L.shellClearance + L.shellThick * 0.92;
        const pGrp = makeGroup(`welt_pocket_${side}`);
        pGrp.position.set(pRadX * Math.sin(pAng), 0.165 * S, pocketSl.cz + pRadZ * Math.cos(pAng));
        pGrp.rotation.y = pAng * 0.85;
        pGrp.rotation.z = sgn * 0.42;
        const welt = makeMesh(`pocket_welt_${side}`, makeRoundedBox(0.095 * S, 0.030 * S, 0.022 * S, 0.007 * S, 2, 2.4), matShell);
        const snap = makeMesh(`pocket_snap_${side}`, makeRoundedBox(L.rSnap * 1.8, L.rSnap * 1.8, 0.012 * S, 0.004 * S, 2, 2.5), matHardware);
        snap.position.set(0, 0.002 * S, 0.011 * S);
        pGrp.add(welt, snap);
        jacketRoot.add(pGrp);
    }

    const shoulderSl = torsoSpec.evalAtY(L.shoulderY);
    let leftBicepPos = [0, 0, 0];
    let leftBicepDir = new THREE.Vector3(1, -1, 0).normalize();
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const p0 = [sgn * (shoulderSl.rx * 0.72), L.shoulderY, shoulderSl.cz];
        const p1 = [sgn * (shoulderSl.rx + 0.052 * S), L.shoulderY - 0.025 * S, shoulderSl.cz - 0.004 * S];
        const p2 = [sgn * (shoulderSl.rx + L.sleeveOutX * 0.48), L.shoulderY - 0.165 * S, shoulderSl.cz + L.sleeveFwdZ * 0.25];
        const p3 = [sgn * (shoulderSl.rx + L.sleeveOutX * 0.80), L.shoulderY - 0.315 * S, shoulderSl.cz + L.sleeveFwdZ * 0.68];
        const p4 = [sgn * (shoulderSl.rx + L.sleeveOutX), L.wristY, shoulderSl.cz + L.sleeveFwdZ];

        const sleevePts = [p0, p1, p2, p3, p4];
        const sleeveRads = [L.rShoulder, L.rBicep, L.rElbow, L.rForearm, L.rWrist];
        jacketRoot.add(markNamedPart(makeMesh(`jacket_sleeve_${side}`, makeTaperedTube(sleevePts, sleeveRads, 18, 12), matSleeve)));

        const wristDir = new THREE.Vector3(p4[0] - p3[0], p4[1] - p3[1], p4[2] - p3[2]).normalize();
        const wristQuat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), wristDir);
        const cuffGrp = makeGroup(`sleeve_cuff_grp_${side}`);
        cuffGrp.position.set(p4[0], p4[1], p4[2]);
        cuffGrp.quaternion.copy(wristQuat);
        const cuffOuter = makeMesh(`sleeve_cuff_knit_${side}`, makeRoundedBox(L.rWrist * 2.15, 0.068 * S, L.rWrist * 2.15, L.rWrist * 0.55, 2, 2.5), matKnit);
        cuffOuter.position.set(0, 0.018 * S, 0);
        const cuffStripe = makeMesh(`sleeve_cuff_stripe_${side}`, makeRoundedBox(L.rWrist * 2.24, 0.012 * S, L.rWrist * 2.24, L.rWrist * 0.55, 2, 2.5), matStripe);
        cuffStripe.position.set(0, 0.018 * S, 0);
        const cuffCap = makeMesh(`sleeve_cuff_inner_${side}`, makeRoundedBox(L.rWrist * 1.48, 0.018 * S, L.rWrist * 1.48, L.rWrist * 0.45, 2, 2.4), matLining);
        cuffCap.position.set(0, 0.048 * S, 0);
        cuffGrp.add(cuffOuter, cuffStripe, cuffCap);
        jacketRoot.add(cuffGrp);

        for (let ri = 0; ri < 2; ri++) {
            const tRuche = ri === 0 ? 0.36 : 0.64;
            const rpA = ri === 0 ? p1 : p2;
            const rpB = ri === 0 ? p2 : p3;
            const rDir = new THREE.Vector3(rpB[0] - rpA[0], rpB[1] - rpA[1], rpB[2] - rpA[2]).normalize();
            const rQuat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), rDir);
            const rRad = (ri === 0 ? L.rBicep : L.rElbow) * 1.03;
            const ruche = makeMesh(`sleeve_ruche_${ri + 1}_${side}`, makeRoundedBox(rRad * 2.02, 0.022 * S, rRad * 2.02, rRad * 0.55, 2, 2.5), matSleeve);
            ruche.position.set(
                rpA[0] + (rpB[0] - rpA[0]) * tRuche,
                rpA[1] + (rpB[1] - rpA[1]) * tRuche,
                rpA[2] + (rpB[2] - rpA[2]) * tRuche
            );
            ruche.quaternion.copy(rQuat);
            jacketRoot.add(ruche);
        }

        const pipePts = [
            [sgn * (shoulderSl.rx * 0.52), L.torsoH - 0.005 * S, shoulderSl.cz + 0.012 * S],
            [sgn * (shoulderSl.rx + 0.032 * S), L.shoulderY + 0.022 * S, shoulderSl.cz],
            [sgn * (shoulderSl.rx + 0.048 * S), L.shoulderY - 0.018 * S, shoulderSl.cz - 0.012 * S]
        ];
        jacketRoot.add(makeMesh(`shoulder_piping_${side}`, makeTaperedTube(pipePts, 0.0065 * S, 10, 6), matPiping));

        if (side === 'l') {
            leftBicepPos = [
                p1[0] * 0.42 + p2[0] * 0.58,
                p1[1] * 0.42 + p2[1] * 0.58,
                p1[2] * 0.42 + p2[2] * 0.58
            ];
            leftBicepDir = new THREE.Vector3(p2[0] - p1[0], p2[1] - p1[1], p2[2] - p1[2]).normalize();
        }

        const slCenterY = L.torsoOriginY + (p1[1] + p4[1]) * 0.5;
        addCollider({
            name: `col_sleeve_${side}`, type: 'box', parentNode: animGroup,
            center: [sgn * (shoulderSl.rx + L.sleeveOutX * 0.55), slCenterY, shoulderSl.cz + L.sleeveFwdZ * 0.45],
            rot: [0.16, 0, -sgn * 0.48],
            halfExtents: [L.rBicep * 1.05, 0.26 * S, L.rBicep * 1.05],
            layer: 'equipment'
        });
    }

    const backYokePts = buildOpenRingPoints(L.torsoH - 0.075 * S, L.shellClearance + L.shellThick + 0.004 * S, 200, 14);
    jacketRoot.add(makeMesh('jacket_back_yoke_seam', makeTaperedTube(backYokePts, 0.009 * S, 14, 6), matShell));

    const backMidSl = torsoSpec.evalAtY(L.torsoH * 0.58);
    const backTopSl = torsoSpec.evalAtY(L.torsoH - 0.07 * S);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const pAng = Math.PI - sgn * THREE.MathUtils.degToRad(34);
        const pleatPts = [
            [(backTopSl.rx + L.shellClearance + L.shellThick) * Math.sin(pAng), L.torsoH - 0.075 * S, backTopSl.cz + (backTopSl.rz + L.shellClearance + L.shellThick) * Math.cos(pAng)],
            [(backMidSl.rx + L.shellClearance + L.shellThick + 0.008 * S) * Math.sin(pAng), L.torsoH * 0.58, backMidSl.cz + (backMidSl.rz + L.shellClearance + L.shellThick + 0.008 * S) * Math.cos(pAng)],
            [(pocketSl.rx + L.shellClearance + L.shellThick) * Math.sin(pAng), 0.14 * S, pocketSl.cz + (pocketSl.rz + L.shellClearance + L.shellThick) * Math.cos(pAng)]
        ];
        jacketRoot.add(makeMesh(`jacket_back_pleat_${side}`, makeTaperedTube(pleatPts, [0.008 * S, 0.011 * S, 0.007 * S], 10, 6), matShell));
    }

    const lockerLoop = makeMesh('jacket_locker_loop', makeRoundedBox(0.044 * S, 0.014 * S, 0.014 * S, 0.005 * S, 2, 2.4), matKnit);
    lockerLoop.position.set(0, L.torsoH - 0.028 * S, backTopSl.cz - (backTopSl.rz + L.shellClearance + L.shellThick + 0.005 * S));
    jacketRoot.add(lockerLoop);

    if (hasFlightPatches) {
        const chestSl = torsoSpec.evalAtY(L.torsoH * 0.72);
        const cAng = -THREE.MathUtils.degToRad(28);
        const cRadX = chestSl.rx + L.shellClearance + L.shellThick + 0.002 * S;
        const cRadZ = chestSl.rz + L.shellClearance + L.shellThick + 0.002 * S;
        const chestPatch = makeMesh('chest_squadron_patch', makeRoundedBox(0.076 * S, 0.076 * S, 0.014 * S, 0.032 * S, 2, 2.5), matPatch);
        chestPatch.position.set(cRadX * Math.sin(cAng), L.torsoH * 0.72, chestSl.cz + cRadZ * Math.cos(cAng));
        chestPatch.rotation.y = cAng * 0.85;
        jacketRoot.add(chestPatch);
        mountSurfaceDecal('chest_patch_emblem', chestPatch, chestDecalMat, [0.064 * S, 0.064 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045
        });

        const backPatch = markNamedPart(makeMesh('back_emblem_patch', makeRoundedBox(0.18 * S, 0.19 * S, 0.014 * S, 0.016 * S, 2, 2.4), matPatch));
        backPatch.position.set(0, L.torsoH * 0.56, backMidSl.cz - (backMidSl.rz + L.shellClearance + L.shellThick + 0.002 * S));
        jacketRoot.add(backPatch);
        mountSurfaceDecal('back_emblem_decal', backPatch, backDecalMat, [0.16 * S, 0.17 * S], {
            face: '-z', surfaceOffset: 0.0045
        });

        const utilGrp = markNamedPart(makeGroup('sleeve_utility_pocket_grp'));
        utilGrp.position.set(leftBicepPos[0], leftBicepPos[1], leftBicepPos[2]);
        const slUp = leftBicepDir.clone().negate();
        const slRight = new THREE.Vector3(0, 0, 1);
        const slOut = new THREE.Vector3().crossVectors(slUp, slRight).normalize();
        const basis = new THREE.Matrix4().makeBasis(slOut, slUp, slRight);
        utilGrp.quaternion.setFromRotationMatrix(basis);

        const pocketOutX = L.rBicep * 0.90;
        const utilBox = makeMesh('sleeve_utility_pocket', makeRoundedBox(0.026 * S, 0.115 * S, 0.088 * S, 0.008 * S, 2, 2.4), matShell);
        utilBox.position.set(pocketOutX, 0, 0);
        const utilZip = makeMesh('sleeve_utility_zipper', makeRoundedBox(0.010 * S, 0.098 * S, 0.010 * S, 0.003 * S, 2, 2.3), matHardware);
        utilZip.position.set(pocketOutX + 0.012 * S, 0, 0.026 * S);
        utilGrp.add(utilBox, utilZip);

        for (let pi = 0; pi < 2; pi++) {
            const penZ = -0.006 * S - pi * 0.020 * S;
            const penCap = makeMesh(`sleeve_pen_slot_${pi + 1}`, makeTaperedTube([[pocketOutX + 0.010 * S, -0.028 * S, penZ], [pocketOutX + 0.010 * S, 0.056 * S, penZ]], [L.rPen, L.rPen * 0.85], 8, 6), matHardware);
            utilGrp.add(penCap);
        }

        const flightTag = makeMesh('flight_ribbon_tag', makeRoundedBox(0.008 * S, 0.036 * S, 0.098 * S, 0.003 * S, 2, 2.2), matTag);
        flightTag.position.set(pocketOutX + 0.022 * S, -0.048 * S, 0.034 * S);
        flightTag.rotation.y = 0.25;
        flightTag.rotation.x = 0.35;
        utilGrp.add(flightTag);
        mountSurfaceDecal('flight_ribbon_decal', flightTag, tagDecalMat, [0.088 * S, 0.030 * S], {
            face: '+x', surfaceOffset: 0.004
        });
        jacketRoot.add(utilGrp);
    }

    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'cape_gear' });
    addCollider({
        name: 'col_jacket_torso', type: 'box', parentNode: animGroup,
        center: [0, 0, 0],
        halfExtents: [L.chestRx + L.shellClearance + L.shellThick, L.torsoH * 0.52, L.chestRz + L.shellClearance + L.shellThick],
        layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked',
        rigMetrics: {}
    });
}