// Asset: parachute_canopy_deployed | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Back-mounted deployed parachute harness, reserve pack, risers, suspension lines & dual-mode canopy.
export const meta = {
    id: 'parachute_canopy_deployed',
    name: 'Parachute Canopy Deployed',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_back', 'glider_canopy', 'openable_flap'],
    sceneTags: ['parachute', 'canopy', 'backpack', 'wearable', 'rescue', 'tactical', 'back_mount'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'rescue_orange', options: ['rescue_orange', 'tactical_olive', 'sky_acrobat'] },
        canopyStyle: { type: 'select', group: 'structure', default: 'ram_air_wing', options: ['ram_air_wing', 'round_dome'] },
        strapMode: { type: 'select', group: 'proportion', default: 'worn', options: ['worn', 'tucked'] },
        canopySpan: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 },
        openAmount: { type: 'number', group: 'state', default: 0.75, min: 0.0, max: 1.0, step: 0.25 },
        hasBeaconStrobe: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Rescue Parafoil',
            values: { colorway: 'rescue_orange', canopyStyle: 'ram_air_wing', strapMode: 'worn', canopySpan: 1.0, openAmount: 0.75, hasBeaconStrobe: true, nightMode: false }
        },
        compact_min: {
            label: 'Compact Tactical',
            values: { colorway: 'tactical_olive', canopyStyle: 'ram_air_wing', strapMode: 'tucked', canopySpan: 0.8, openAmount: 0.25, hasBeaconStrobe: false, nightMode: false }
        },
        grand_max: {
            label: 'Grand Acrobat Wing',
            values: { colorway: 'sky_acrobat', canopyStyle: 'ram_air_wing', strapMode: 'worn', canopySpan: 1.25, openAmount: 1.0, hasBeaconStrobe: true, nightMode: false }
        },
        night_or_state: {
            label: 'Night Rescue Dome',
            values: { colorway: 'rescue_orange', canopyStyle: 'round_dome', strapMode: 'worn', canopySpan: 1.05, openAmount: 0.75, hasBeaconStrobe: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Airborne Round Chute',
            values: { colorway: 'tactical_olive', canopyStyle: 'round_dome', strapMode: 'tucked', canopySpan: 1.15, openAmount: 0.5, hasBeaconStrobe: false, nightMode: false }
        }
    },
    relatedAssets: ['tactical_skydiver_pack', 'aviator_goggles', 'airdrop_supply_crate', 'pilot_flight_helmet'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout, lodSeg,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLoftSurface,
        makeTaperedTube, makeLatheProfile, makeStrutBetween, makeCurvedPatch,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal, makeOffsetGroup,
        inferEquipmentRoleProfile, evalWearableClearance, makeTorsoConformedStrap,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['rescue_orange', 'tactical_olive', 'sky_acrobat'], 'rescue_orange');
    const canopyStyle = pick(options.canopyStyle, ['ram_air_wing', 'round_dome'], 'ram_air_wing');
    const strapMode = pick(options.strapMode, ['worn', 'tucked'], 'worn');
    const canopySpan = clamp(options.canopySpan, 0.8, 1.25, 1.0);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.75);
    const hasBeaconStrobe = options.hasBeaconStrobe !== undefined ? Boolean(options.hasBeaconStrobe) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, canopyStyle, strapMode, canopySpan, openAmount, hasBeaconStrobe, nightMode });

    const PALETTES = {
        rescue_orange: {
            canopyA: '#E85D2A',
            canopyB: '#FFF6E5',
            pack: '#3A414A',
            webbing: '#2B3038',
            hardware: '#B8C4D0',
            toggle: '#FF9E2C',
            beacon: '#FF3B30',
            label: 'RESCUE-07'
        },
        tactical_olive: {
            canopyA: '#3B6E4C',
            canopyB: '#C7B893',
            pack: '#474F42',
            webbing: '#2E332B',
            hardware: '#525964',
            toggle: '#D4A24C',
            beacon: '#00E5FF',
            label: 'AIRBORNE'
        },
        sky_acrobat: {
            canopyA: '#2F6FD6',
            canopyB: '#FFCE45',
            pack: '#2D3A52',
            webbing: '#1F2633',
            hardware: '#D4A24C',
            toggle: '#E84A5F',
            beacon: '#00E5FF',
            label: 'AERO-X'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.rescue_orange;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('backpack', {
        fitClearance: 1.0,
        buildWidth: roleProfile.hostBuildWidth,
        pauldronsTier: roleProfile.recommendedPauldronsTier
    });

    const isRound = canopyStyle === 'round_dome';
    const L = strictLayout({
        packW: 0.34,
        packH: 0.46,
        packD: 0.16,
        packTopY: 0.19,
        packBotY: -0.27,
        packZ: Math.max(0.015, clr.backClearZ || 0.015),
        riserSpanX: 0.135,
        riserTopY: 0.56,
        canopyBaseY: isRound ? 1.54 : 1.62,
        canopyHalfW: (isRound ? 0.86 : 0.96) * canopySpan,
        canopyArchH: (isRound ? 0.52 : 0.24) * canopySpan,
        canopyChord: (isRound ? 1.72 : 0.72) * canopySpan,
        canopyTipY: (isRound ? 1.54 : 1.62) - (isRound ? 0.02 : 0.18 * canopySpan),
        rLine: 0.0042,
        rRing: 0.022,
        shoulderStrapX: Math.min(0.145, (clr.torsoHalfW || 0.18) * 0.76)
    });

    const matCanopyA = makeMat('mat_canopy_primary', 'cloth_accent', {
        color: pal.canopyA, roughness: 0.58, metalness: 0.03, microKind: 'cloth_fold'
    });
    const matCanopyB = makeMat('mat_canopy_stripe', 'cloth_accent', {
        color: pal.canopyB, roughness: 0.56, metalness: 0.03, microKind: 'cloth_fold'
    });
    const matPack = makeMat('mat_pack_cordura', 'primary_surface', {
        color: pal.pack, roughness: 0.84, metalness: 0.02, microKind: 'cloth'
    });
    const matWebbing = makeMat('mat_harness_webbing', 'secondary_trim', {
        color: pal.webbing, roughness: 0.78, metalness: 0.04, microKind: 'leather'
    });
    const matHardware = makeMat('mat_metal_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matToggle = makeMat('mat_steering_toggle', 'cloth_accent', {
        color: pal.toggle, roughness: 0.48, metalness: 0.04
    });
    const matCord = makeMat('mat_suspension_cord', 'secondary_trim', {
        color: '#E6E2D8', roughness: 0.82, metalness: 0.02
    });
    const matBeacon = makeMat('mat_beacon_strobe', 'emissive_core', {
        color: pal.beacon, roughness: 0.14, metalness: 0.10,
        emissive: pal.beacon, emissiveIntensity: nightMode ? 1.5 : 0.25,
        dayEmissive: pal.beacon, dayEmissiveIntensity: 0.25,
        nightEmissive: pal.beacon, nightEmissiveIntensity: 1.5, nightUseAccent: true
    });

    const packDecalMat = makeCanvasDecal('decal_pack_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(20, 24, 30, 0.82)';
        ctx.fillRect(14, 18, w - 28, h - 36);
        ctx.strokeStyle = pal.toggle;
        ctx.lineWidth = 8;
        ctx.strokeRect(22, 26, w - 44, h - 52);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.label, w * 0.5, h * 0.42, w - 72);
        ctx.fillStyle = pal.toggle;
        ctx.font = 'bold 24px monospace';
        ctx.fillText('RESERVE CHUTE', w * 0.5, h * 0.70, w - 72);
    }, { width: 256, height: 192, roughness: 0.72, metalness: 0.02 });

    const canopyDecalMat = makeCanvasDecal('decal_canopy_insignia', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(28, 34, 42, 0.86)';
        ctx.fill();
        ctx.lineWidth = 10;
        ctx.strokeStyle = pal.canopyB;
        ctx.stroke();
        ctx.fillStyle = pal.toggle;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.22);
        ctx.lineTo(w * 0.72, h * 0.66);
        ctx.lineTo(w * 0.5, h * 0.56);
        ctx.lineTo(w * 0.28, h * 0.66);
        ctx.closePath();
        ctx.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.55, metalness: 0.04 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.rescue_orange;
        if (matByName.mat_canopy_primary) matByName.mat_canopy_primary.color.set(p.canopyA);
        if (matByName.mat_canopy_stripe) matByName.mat_canopy_stripe.color.set(p.canopyB);
        if (matByName.mat_pack_cordura) matByName.mat_pack_cordura.color.set(p.pack);
        if (matByName.mat_harness_webbing) matByName.mat_harness_webbing.color.set(p.webbing);
        if (matByName.mat_metal_hardware) matByName.mat_metal_hardware.color.set(p.hardware);
        if (matByName.mat_steering_toggle) matByName.mat_steering_toggle.color.set(p.toggle);
        if (matByName.mat_beacon_strobe) {
            matByName.mat_beacon_strobe.color.set(p.beacon);
            setDayEmissive(matByName.mat_beacon_strobe, p.beacon, 0.25);
            setNightEmissive(matByName.mat_beacon_strobe, p.beacon, 1.5);
        }
    });

    // --- 1. Back-Mount Harness Plate & Conformed Straps on animGroup ---
    const backPad = markNamedPart(makeMesh('harness_back_pad', makeRoundedBox(L.packW * 0.90, L.packH * 0.92, 0.032, 0.012, 2, 2.4), matWebbing));
    backPad.position.set(0, L.packTopY - L.packH * 0.5, 0.016);
    animGroup.add(backPad);

    for (const [idx, sgn] of [-1, 1].entries()) {
        const sideTag = idx === 0 ? 'l' : 'r';
        const anchorTop = [sgn * L.shoulderStrapX, L.packTopY - 0.04, 0.022];
        const anchorBot = [sgn * L.shoulderStrapX, L.packBotY + 0.055, 0.022];

        const dRing = makeMesh(`harness_dring_${sideTag}`, makeLatheProfile([
            [0.014, -0.006], [0.022, -0.006], [0.022, 0.006], [0.014, 0.006], [0.014, -0.006]
        ], lodSeg(12, 8)), matHardware);
        dRing.position.set(anchorTop[0], anchorTop[1] + 0.032, anchorTop[2] + 0.012);
        dRing.rotation.x = Math.PI * 0.5;
        animGroup.add(dRing);

        if (strapMode === 'worn') {
            const strapGeo = makeTorsoConformedStrap(clr, anchorTop, anchorBot, {
                mode: 'over_shoulder',
                strapWidth: 0.040,
                strapThick: 0.011,
                inBackMountSpace: true,
                zeroOrigin: false
            });
            animGroup.add(markNamedPart(makeMesh(`harness_strap_${sideTag}`, strapGeo, matWebbing)));
        } else {
            const tuckedGeo = makeTaperedTube([
                [anchorTop[0], anchorTop[1], 0.014],
                [anchorTop[0] * 0.85, (anchorTop[1] + anchorBot[1]) * 0.5, 0.008],
                [anchorBot[0], anchorBot[1], 0.014]
            ], [0.018, 0.018], 10, 6, { profile: 'strap', aspect: 0.35 });
            animGroup.add(makeMesh(`harness_strap_tucked_${sideTag}`, tuckedGeo, matWebbing));
        }

        const buckle = makeMesh(`harness_buckle_${sideTag}`, makeRoundedBox(0.046, 0.032, 0.016, 0.005, 2, 2.3), matHardware);
        buckle.position.set(anchorBot[0], anchorBot[1] + 0.02, anchorBot[2] + 0.014);
        animGroup.add(buckle);
    }

    // --- 2. Main Parachute Container Pack under pack_sway_pivot ---
    const packSwayPivot = markNamedPart(mountPivotAtLocal('pack_sway_pivot', animGroup, [0, L.packTopY, L.packZ], {
        role: 'pack_sway', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-4, 14], z: [-5, 5] }
    }));

    const packCenterY = -L.packH * 0.5;
    const packCenterZ = L.packD * 0.5 + 0.012;
    const packShell = markNamedPart(makeMesh('pack_container_body', makeRoundedBox(L.packW, L.packH, L.packD, 0.028, 3, 2.45, 0.94), matPack));
    packShell.position.set(0, packCenterY, packCenterZ);
    packSwayPivot.add(packShell);

    const reserveBay = makeMesh('pack_reserve_bay', makeRecessedPanel(L.packW * 0.78, L.packH * 0.44, 0.026, 0.022, 0.012, 0.006, { face: '+z' }), matPack);
    reserveBay.position.set(0, packCenterY + L.packH * 0.16, packCenterZ + L.packD * 0.5 + 0.008);
    packSwayPivot.add(reserveBay);
    mountSurfaceDecal('pack_reserve_decal', reserveBay, packDecalMat, [L.packW * 0.62, L.packH * 0.30], {
        face: '+z', surfaceOffset: 0.0045, insideRecess: true, recessDepth: 0.012, parent: packSwayPivot
    });

    const bottomPouch = makeMesh('pack_drogue_pouch', makeRoundedBox(L.packW * 0.84, L.packH * 0.24, 0.056, 0.018, 2, 2.4), matWebbing);
    bottomPouch.position.set(0, packCenterY - L.packH * 0.30, packCenterZ + L.packD * 0.5 + 0.012);
    packSwayPivot.add(bottomPouch);

    for (const bandY of [packCenterY + L.packH * 0.36, packCenterY - L.packH * 0.08]) {
        const band = makeMesh(`pack_compression_band_${bandY > packCenterY ? 'top' : 'bot'}`, makeRoundedBox(L.packW + 0.016, 0.032, L.packD + 0.016, 0.008, 2, 2.3), matWebbing);
        band.position.set(0, bandY, packCenterZ);
        packSwayPivot.add(band);
    }

    // Asymmetric right-side ripcord handle & cable (-X is right in back-mount space? Keep on +X for clear 3/4 view silhouette)
    const ripcordHousing = makeMesh('pack_ripcord_housing', makeTaperedTube([
        [L.packW * 0.46, packCenterY + 0.14, packCenterZ + 0.01],
        [L.packW * 0.54, packCenterY + 0.02, packCenterZ + 0.03],
        [L.packW * 0.50, packCenterY - 0.12, packCenterZ + 0.02]
    ], [0.011, 0.011], 10, 6), matHardware);
    const ripcordHandle = makeMesh('pack_ripcord_handle', makeRoundedBox(0.032, 0.072, 0.026, 0.009, 2, 2.4), matToggle);
    ripcordHandle.position.set(L.packW * 0.52, packCenterY - 0.13, packCenterZ + 0.026);
    packSwayPivot.add(ripcordHousing, ripcordHandle);

    // Optional Emergency Beacon Strobe & Altimeter Pod (asymmetric on -X side)
    if (hasBeaconStrobe) {
        const beaconHousing = markNamedPart(makeMesh('beacon_strobe_housing', makeRoundedBox(0.068, 0.088, 0.054, 0.014, 2, 2.4), matWebbing));
        beaconHousing.position.set(-L.packW * 0.52, packCenterY + 0.10, packCenterZ + 0.012);
        const beaconLens = makeMesh('beacon_strobe_lens', makeLatheProfile([
            [0, 0], [0.022, 0], [0.024, 0.014], [0.016, 0.028], [0, 0.032]
        ], lodSeg(12, 8)), matBeacon);
        beaconLens.position.set(-L.packW * 0.52, packCenterY + 0.142, packCenterZ + 0.012);
        const beaconAnt = makeMesh('beacon_whip_antenna', makeTaperedTube([
            [-L.packW * 0.53, packCenterY + 0.13, packCenterZ - 0.01],
            [-L.packW * 0.57, packCenterY + 0.30, packCenterZ - 0.04]
        ], [0.0055, 0.0025], 8, 6), matHardware);
        packSwayPivot.add(beaconHousing, beaconLens, beaconAnt);
    }

    // --- 3. Articulated Deployment Flap under flap_lid_pivot ---
    const flapLidPivot = markNamedPart(mountPivotAtLocal('flap_lid_pivot', packSwayPivot, [0, -0.018, packCenterZ + L.packD * 0.5 + 0.004], {
        role: 'container_flap', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-110, 0] }, defaultOpenRatio: openAmount
    }));
    const flapOffset = makeOffsetGroup(flapLidPivot, 'flap_lid_offset', { rot: [-openAmount * 1.25, 0, 0] });
    const flapPlate = makeMesh('pack_deployment_flap', makeRoundedBox(L.packW * 0.84, 0.13, 0.022, 0.008, 2, 2.4), matPack);
    flapPlate.position.set(0, -0.055, 0.008);
    const flapTab = makeMesh('pack_flap_pull_tab', makeRoundedBox(0.068, 0.028, 0.014, 0.005, 2, 2.3), matToggle);
    flapTab.position.set(0, -0.118, 0.014);
    flapOffset.add(flapPlate, flapTab);

    // --- 4. Deployed Canopy Assembly under canopy_pivot ---
    const canopyPivot = markNamedPart(mountPivotAtLocal('canopy_pivot', packSwayPivot, [0, 0.012, packCenterZ - 0.02], {
        role: 'canopy_sway', kind: 'rigid_pivot', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 22], y: [-15, 15], z: [-22, 22] },
        idleMotion: { swayAmpDeg: 4.5, swayHz: 0.45 }
    }));
    const canopyOffset = makeOffsetGroup(canopyPivot, 'canopy_offset', { rot: [-(1.0 - openAmount) * 0.10, 0, 0] });

    // Dual Risers, 3-Ring Release Links, Steering Toggles & Slider Cloth
    const riserTopNodes = [];
    for (const [idx, sgn] of [-1, 1].entries()) {
        const sideTag = idx === 0 ? 'l' : 'r';
        const basePt = [sgn * L.riserSpanX, -0.02, 0.0];
        const midPt = [sgn * (L.riserSpanX + 0.05), L.riserTopY * 0.52, -0.02];
        const topPt = [sgn * (L.riserSpanX + 0.11), L.riserTopY, -0.04];
        riserTopNodes.push(topPt);

        const riserFront = markNamedPart(makeMesh(`riser_front_${sideTag}`, makeTaperedTube([
            [basePt[0], basePt[1], basePt[2] + 0.015],
            [midPt[0], midPt[1], midPt[2] + 0.025],
            [topPt[0], topPt[1], topPt[2] + 0.032]
        ], [0.016, 0.014], 10, 6, { profile: 'strap', aspect: 0.35 }), matWebbing));
        const riserRear = makeMesh(`riser_rear_${sideTag}`, makeTaperedTube([
            [basePt[0], basePt[1], basePt[2] - 0.015],
            [midPt[0], midPt[1], midPt[2] - 0.025],
            [topPt[0], topPt[1], topPt[2] - 0.032]
        ], [0.016, 0.014], 10, 6, { profile: 'strap', aspect: 0.35 }), matWebbing);

        const linkHub = makeMesh(`riser_3ring_${sideTag}`, makeRoundedBox(0.036, 0.054, 0.076, 0.008, 2, 2.3), matHardware);
        linkHub.position.set(topPt[0], topPt[1], topPt[2]);

        const toggleLoop = makeMesh(`steering_toggle_${sideTag}`, makeRoundedBox(0.024, 0.092, 0.032, 0.009, 2, 2.4), matToggle);
        toggleLoop.position.set(midPt[0] + sgn * 0.022, midPt[1] - 0.06, midPt[2] - 0.026);
        toggleLoop.rotation.z = sgn * -0.18;

        canopyOffset.add(riserFront, riserRear, linkHub, toggleLoop);
    }

    const sliderCloth = makeMesh('canopy_slider_cloth', makeRoundedBox((L.riserSpanX + 0.11) * 2.1, 0.016, 0.14, 0.006, 2, 2.3), matCanopyB);
    sliderCloth.position.set(0, L.riserTopY + 0.04, -0.04);
    canopyOffset.add(sliderCloth);

    // Build Canopy Geometry: Ram-Air Parafoil Wing OR Round Multi-Gore Dome
    let canopyTopHost = null;
    let apexAnchor = [0, L.canopyBaseY + L.canopyArchH, -0.06];

    if (!isRound) {
        // --- 7-Cell Inflated Ram-Air Parafoil Wing ---
        const cellCount = 7;
        const cellHalfW = L.canopyHalfW / cellCount;
        const airfoilSpan = cellHalfW * 2.02;

        for (let i = 0; i < cellCount; i++) {
            const uCenter = ((i + 0.5) / cellCount) * 2 - 1; // -1 .. +1
            const cellX = uCenter * L.canopyHalfW;
            const archDrop = uCenter * uCenter * L.canopyArchH;
            const cellY = L.canopyBaseY + L.canopyArchH - archDrop;
            const tiltZ = -uCenter * 0.34;
            const chordLocal = L.canopyChord * (1.0 - 0.14 * uCenter * uCenter);
            const thickLocal = 0.155 * canopySpan * (1.0 - 0.18 * uCenter * uCenter);

            const pathPts = [
                [-airfoilSpan * 0.49, 0, 0],
                [-airfoilSpan * 0.25, 0.026 * canopySpan, 0],
                [0, 0.036 * canopySpan, 0],
                [airfoilSpan * 0.25, 0.026 * canopySpan, 0],
                [airfoilSpan * 0.49, 0, 0]
            ];
            const stations = [
                { t: 0.0, profile: 'airfoil', chord: chordLocal * 0.96, thickness: thickLocal * 0.72 },
                { t: 0.25, profile: 'airfoil', chord: chordLocal, thickness: thickLocal * 1.05 },
                { t: 0.5, profile: 'airfoil', chord: chordLocal * 1.02, thickness: thickLocal * 1.12 },
                { t: 0.75, profile: 'airfoil', chord: chordLocal, thickness: thickLocal * 1.05 },
                { t: 1.0, profile: 'airfoil', chord: chordLocal * 0.96, thickness: thickLocal * 0.72 }
            ];
            const cellGeo = makeLoftSurface(pathPts, stations, {
                tubularSeg: lodSeg(10, 6), radialSeg: lodSeg(14, 10),
                normalHint: [0, 0, 1], binormalHint: [0, 1, 0], smoothCapNormals: true
            });
            const isAccentCell = i === 1 || i === 3 || i === 5;
            const cellMesh = markNamedPart(makeMesh(`canopy_cell_${i + 1}`, cellGeo, isAccentCell ? matCanopyB : matCanopyA));
            cellMesh.position.set(cellX, cellY, -0.05);
            cellMesh.rotation.z = tiltZ;
            canopyOffset.add(cellMesh);

            if (i === 3) {
                canopyTopHost = cellMesh;
                apexAnchor = [0, cellY + thickLocal * 0.48, -0.05 - chordLocal * 0.46];
            }

            // Recessed intake cell mouth visual rim on leading edge (+Z)
            const mouthRim = makeMesh(`canopy_intake_rim_${i + 1}`, makeRoundedBox(airfoilSpan * 0.74, thickLocal * 0.46, 0.022, 0.008, 2, 2.3), matWebbing);
            mouthRim.position.set(cellX, cellY - thickLocal * 0.08, -0.05 + chordLocal * 0.44);
            mouthRim.rotation.z = tiltZ;
            canopyOffset.add(mouthRim);

            // Connect suspension lines from cell bottom to left/right riser hubs
            if (i === 0 || i === 1 || i === 2 || i === 4 || i === 5 || i === 6) {
                const riserIdx = i < 3 ? 0 : 1;
                const rTop = riserTopNodes[riserIdx];
                const fwdAttach = [cellX, cellY - thickLocal * 0.34, -0.05 + chordLocal * 0.24];
                const aftAttach = [cellX, cellY - thickLocal * 0.30, -0.05 - chordLocal * 0.22];
                makeStrutBetween(`line_fwd_${i + 1}`, [rTop[0], rTop[1], rTop[2] + 0.028], fwdAttach, L.rLine, matCord, { embed: 0.015, radialSeg: 5, shadow: false, parent: canopyOffset });
                makeStrutBetween(`line_aft_${i + 1}`, [rTop[0], rTop[1], rTop[2] - 0.028], aftAttach, L.rLine, matCord, { embed: 0.015, radialSeg: 5, shadow: false, parent: canopyOffset });
            }
        }

        // Sculpted Wingtip Stabilizers
        for (const [idx, sgn] of [-1, 1].entries()) {
            const sideTag = idx === 0 ? 'l' : 'r';
            const tipX = sgn * (L.canopyHalfW + 0.01);
            const tipY = L.canopyBaseY - 0.04 * canopySpan;
            const stabGeo = makeCurvedPatch(L.canopyChord * 0.78, 0.24 * canopySpan, 0.018, 0.08, 0.06, { segX: 6, segY: 5, oval: 0.35 });
            const stabMesh = markNamedPart(makeMesh(`canopy_stabilizer_${sideTag}`, stabGeo, matCanopyA));
            stabMesh.position.set(tipX, tipY, -0.06);
            stabMesh.rotation.y = sgn * Math.PI * 0.5;
            canopyOffset.add(stabMesh);
        }

        if (canopyTopHost) {
            mountSurfaceDecal('canopy_top_insignia', canopyTopHost, canopyDecalMat, [0.24 * canopySpan, 0.24 * canopySpan], {
                face: '+y', shape: 'circle', surfaceOffset: 0.006, conformToSurface: 'auto', parent: canopyOffset
            });
        }
    } else {
        // --- 8-Gore Classic Segmented Round Dome Canopy ---
        const goreCount = 8;
        const rDome = L.canopyHalfW;
        const domeH = L.canopyArchH;
        const rApex = 0.16 * canopySpan;

        for (let g = 0; g < goreCount; g++) {
            const angMid = ((g + 0.5) / goreCount) * Math.PI * 2;
            const chordW = (2 * Math.PI * rDome) / goreCount;
            const arcPts = [];
            const arcStations = [];
            const steps = 5;
            for (let s = 0; s <= steps; s++) {
                const t = s / steps; // 0 = apex ring, 1 = skirt rim
                const phi = t * (Math.PI * 0.48);
                const rCur = rApex + (rDome - rApex) * Math.sin(phi);
                const yCur = L.canopyBaseY + domeH * Math.cos(phi);
                arcPts.push([Math.cos(angMid) * rCur, yCur, Math.sin(angMid) * rCur - 0.04]);
                const wScale = (0.28 + 0.76 * (rCur / rDome)) * chordW * 0.54;
                arcStations.push({ t, profile: 'd_trim', scaleX: 0.032 * canopySpan, scaleY: wScale });
            }
            const goreGeo = makeLoftSurface(arcPts, arcStations, {
                tubularSeg: lodSeg(10, 6), radialSeg: lodSeg(8, 6),
                normalHint: [0, 1, 0], smoothCapNormals: true
            });
            const goreMat = g % 2 === 0 ? matCanopyA : matCanopyB;
            canopyOffset.add(markNamedPart(makeMesh(`canopy_gore_${g + 1}`, goreGeo, goreMat)));

            // Suspension line from gore skirt edge down to nearest riser hub
            const skirtX = Math.cos(angMid) * (rDome * 0.96);
            const skirtZ = Math.sin(angMid) * (rDome * 0.96) - 0.04;
            const skirtY = L.canopyBaseY + 0.02;
            const riserIdx = skirtX < 0 ? 0 : 1;
            const rTop = riserTopNodes[riserIdx];
            const zOff = skirtZ >= -0.04 ? 0.028 : -0.028;
            makeStrutBetween(`dome_line_${g + 1}`, [rTop[0], rTop[1], rTop[2] + zOff], [skirtX, skirtY, skirtZ], L.rLine, matCord, { embed: 0.015, radialSeg: 5, shadow: false, parent: canopyOffset });
        }

        // Reinforced Skirt Band & Apex Vent Cap
        const skirtBand = makeMesh('canopy_skirt_hem', makeLatheProfile([
            [rDome * 0.94, -0.02], [rDome * 1.01, -0.02], [rDome * 1.01, 0.028], [rDome * 0.94, 0.028], [rDome * 0.94, -0.02]
        ], lodSeg(24, 16)), matWebbing);
        skirtBand.position.set(0, L.canopyBaseY + 0.01, -0.04);

        const apexCap = markNamedPart(makeMesh('canopy_apex_vent_cap', makeLatheProfile([
            [0, 0], [rApex * 1.18, 0], [rApex * 1.05, 0.045], [rApex * 0.55, 0.075], [0, 0.085]
        ], lodSeg(16, 12)), matCanopyA));
        apexCap.position.set(0, L.canopyBaseY + domeH + 0.035, -0.04);
        canopyOffset.add(skirtBand, apexCap);
        canopyTopHost = apexCap;
        apexAnchor = [0, L.canopyBaseY + domeH + 0.10, -0.04];

        for (let v = 0; v < 4; v++) {
            const va = (v / 4) * Math.PI * 2;
            makeStrutBetween(`apex_vent_strut_${v + 1}`,
                [Math.cos(va) * rApex, L.canopyBaseY + domeH - 0.01, Math.sin(va) * rApex - 0.04],
                [Math.cos(va) * rApex * 0.85, L.canopyBaseY + domeH + 0.05, Math.sin(va) * rApex * 0.85 - 0.04],
                0.006, matCord, { embed: 0.012, radialSeg: 5, shadow: false, parent: canopyOffset }
            );
        }

        mountSurfaceDecal('canopy_apex_insignia', apexCap, canopyDecalMat, [rApex * 1.45, rApex * 1.45], {
            face: '+y', shape: 'circle', surfaceOffset: 0.005, parent: canopyOffset
        });
    }

    // Optional Trailing Pilot Drogue Chute (back_34 & top_down focal storytelling)
    if (hasBeaconStrobe) {
        const drogueEnd = [apexAnchor[0], apexAnchor[1] + 0.16, apexAnchor[2] - 0.52];
        const bridle = makeMesh('drogue_bridle_strap', makeTaperedTube([
            apexAnchor,
            [apexAnchor[0], apexAnchor[1] + 0.08, apexAnchor[2] - 0.26],
            drogueEnd
        ], [0.008, 0.006], 8, 6, { profile: 'strap', aspect: 0.4 }), matWebbing);
        const drogueCone = markNamedPart(makeMesh('pilot_drogue_chute', makeLatheProfile([
            [0, 0], [0.035, 0.02], [0.11, 0.12], [0.135, 0.19], [0.115, 0.21], [0, 0.19]
        ], lodSeg(12, 8)), matToggle));
        drogueCone.position.set(drogueEnd[0], drogueEnd[1], drogueEnd[2]);
        drogueCone.rotation.x = -Math.PI * 0.42;
        canopyOffset.add(bridle, drogueCone);
    }

    // --- 5. Sockets & Analytical Colliders ---
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'backpack' });
    addSocket('vfx_trail_l', canopyOffset, [-L.canopyHalfW * 0.94, L.canopyTipY, -L.canopyChord * 0.42], [0, 0, 0], { accepts: ['vfx_trail'] });
    addSocket('vfx_trail_r', canopyOffset, [L.canopyHalfW * 0.94, L.canopyTipY, -L.canopyChord * 0.42], [0, 0, 0], { accepts: ['vfx_trail'] });

    addCollider({
        name: 'col_pack_container', type: 'box', parentNode: packSwayPivot,
        center: [0, packCenterY, packCenterZ],
        halfExtents: [L.packW * 0.54, L.packH * 0.52, L.packD * 0.56], layer: 'equipment'
    });
    addCollider({
        name: 'col_canopy_wing', type: 'box', parentNode: canopyPivot,
        center: [0, L.canopyBaseY + L.canopyArchH * 0.52, -0.05],
        halfExtents: [L.canopyHalfW * 1.02, Math.max(0.18, L.canopyArchH * 0.65), L.canopyChord * 0.54], layer: 'equipment'
    });
    addCollider({
        name: 'col_risers_lines', type: 'box', parentNode: canopyPivot,
        center: [0, L.canopyBaseY * 0.5, -0.04],
        halfExtents: [L.canopyHalfW * 0.42, L.canopyBaseY * 0.46, 0.16], layer: 'equipment'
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