// Asset: drogue_parachute_pack | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Back-mounted drogue parachute pack with hinged deployment bay, ripcord D-ring, CO2 canister & altimeter pod.
// Rig: hinge_mechanism | Pivot: attach-point (locked) | 4-view vinyl_chibi tactical finish.

export const meta = {
    id: 'drogue_parachute_pack',
    name: 'Drogue Parachute Pack',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_back', 'openable_chute_flap', 'ripcord_deploy'],
    sceneTags: ['parachute', 'drogue', 'backpack', 'tactical', 'aviation', 'wearable', 'back_mount'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'rescue_orange', options: ['rescue_orange', 'tactical_olive', 'orbital_white'] },
        strapMode: { type: 'select', group: 'structure', default: 'worn', options: ['worn', 'tucked'] },
        packDepthRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        openAmount: { type: 'number', group: 'state', default: 0.15, min: 0.0, max: 1.0, step: 0.15 },
        hasReserveCanister: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Rescue Drogue Ready',
            values: { colorway: 'rescue_orange', strapMode: 'worn', packDepthRatio: 1.0, openAmount: 0.15, hasReserveCanister: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Stowed Low-Profile',
            values: { colorway: 'tactical_olive', strapMode: 'tucked', packDepthRatio: 0.85, openAmount: 0.0, hasReserveCanister: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Orbital Heavy Rig',
            values: { colorway: 'orbital_white', strapMode: 'worn', packDepthRatio: 1.2, openAmount: 0.45, hasReserveCanister: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Drop Deployed',
            values: { colorway: 'rescue_orange', strapMode: 'worn', packDepthRatio: 1.05, openAmount: 0.75, hasReserveCanister: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Tactical Recon Rig',
            values: { colorway: 'tactical_olive', strapMode: 'worn', packDepthRatio: 0.9, openAmount: 0.0, hasReserveCanister: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['tactical_aviator_helmet', 'altimeter_wrist_gauge', 'pilot_flight_goggles', 'emergency_flare_pistol'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance, makeTorsoConformedStrap,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['rescue_orange', 'tactical_olive', 'orbital_white'], 'rescue_orange');
    const strapMode = pick(options.strapMode, ['worn', 'tucked'], 'worn');
    const packDepthRatio = clamp(options.packDepthRatio, 0.85, 1.2, 1.0);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.15);
    const hasReserveCanister = options.hasReserveCanister !== undefined ? Boolean(options.hasReserveCanister) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, strapMode, packDepthRatio, openAmount, hasReserveCanister, nightMode, scale: S });

    const PALETTES = {
        rescue_orange: {
            fabric: '#D95B26',
            trim: '#2F3640',
            canopy: '#FFF4E0',
            steel: '#B8C4D0',
            brass: '#D4A24C',
            ripcord: '#FFD02E',
            strobe: '#00E5FF',
            decalBg: '#232830',
            decalFg: '#FFD02E'
        },
        tactical_olive: {
            fabric: '#4E5D46',
            trim: '#2B3036',
            canopy: '#E2C285',
            steel: '#7B8794',
            brass: '#C49A45',
            ripcord: '#E0483E',
            strobe: '#FF9E2C',
            decalBg: '#222723',
            decalFg: '#E2C285'
        },
        orbital_white: {
            fabric: '#E6ECF2',
            trim: '#354052',
            canopy: '#E0533C',
            steel: '#C5D0DC',
            brass: '#D4A24C',
            ripcord: '#FF9E2C',
            strobe: '#00E5FF',
            decalBg: '#242D3C',
            decalFg: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.rescue_orange;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('backpack', {
        pauldronsTier: roleProfile.recommendedPauldronsTier,
        buildWidth: roleProfile.hostBuildWidth,
        fitClearance: 1.0
    });

    const packW = 0.34 * S;
    const packH = 0.46 * S;
    const packD = 0.165 * S * packDepthRatio;
    const mountZ = Math.max(0.012 * S, (clr.mountZ || 0.015) * S);
    const swayY = 0.18 * S;
    const bodyCenterLocalY = -0.17 * S;
    const packTopLocalY = bodyCenterLocalY + packH * 0.5;
    const packBotLocalY = bodyCenterLocalY - packH * 0.5;
    const packMidZ = packD * 0.5;
    const packFrontZ = packD;
    const bayW = packW * 0.74;
    const bayH = packH * 0.60;
    const bayD = Math.min(0.078 * S, packD * 0.48);
    const bayCenterLocalY = bodyCenterLocalY - 0.015 * S;
    const bayTopLocalY = bayCenterLocalY + bayH * 0.5;
    const bayBotLocalY = bayCenterLocalY - bayH * 0.5;
    const flapThick = 0.026 * S;

    const L = strictLayout({
        S,
        mountZ,
        swayY,
        packW,
        packHalfW: packW * 0.5,
        packH,
        packHalfH: packH * 0.5,
        packD,
        packMidZ,
        packFrontZ,
        bodyCenterLocalY,
        packTopLocalY,
        packBotLocalY,
        bayW,
        bayH,
        bayD,
        bayCenterLocalY,
        bayTopLocalY,
        bayBotLocalY,
        flapThick,
        strapX: Math.min(packW * 0.36, (clr.torsoHalfW || 0.16) * 0.78 * S),
        rBottle: 0.036 * S,
        bottleH: 0.24 * S,
        rCanister: 0.048 * S,
        canisterLen: packW * 0.84,
        rStrobe: 0.022 * S,
        rRing: 0.022 * S,
        ripcordLocalY: bodyCenterLocalY + 0.04 * S,
        altimeterLocalY: bodyCenterLocalY - 0.09 * S
    });

    const matFabric = makeMat('mat_pack_fabric', 'primary_surface', {
        color: pal.fabric, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_pack_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.66, metalness: 0.04, microKind: 'rubber'
    });
    const matCanopy = makeMat('mat_chute_canopy', 'cloth_accent', {
        color: pal.canopy, roughness: 0.56, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matSteel = makeMat('mat_hardware_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_hardware_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.58, hdrMetalness: 0.92
    });
    const matRipcord = makeMat('mat_ripcord_accent', 'cloth_accent', {
        color: pal.ripcord, roughness: 0.42, metalness: 0.04
    });
    const matGlass = makeMat('mat_glass_lens', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false
    });
    const matStrobe = makeMat('mat_strobe_core', 'emissive_core', {
        color: pal.strobe, roughness: 0.14, metalness: 0.10,
        emissive: pal.strobe, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: pal.strobe, dayEmissiveIntensity: 0.25,
        nightEmissive: pal.strobe, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const flapDecalMat = makeCanvasDecal('mat_drogue_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.decalBg;
        ctx.fillRect(16, 16, w - 32, h - 32);
        ctx.strokeStyle = pal.decalFg;
        ctx.lineWidth = 10;
        ctx.strokeRect(24, 24, w - 48, h - 48);

        ctx.fillStyle = pal.decalFg;
        for (let i = 0; i < 4; i++) {
            const sx = 42 + i * 54;
            ctx.beginPath();
            ctx.moveTo(sx, 40);
            ctx.lineTo(sx + 28, 40);
            ctx.lineTo(sx + 10, 74);
            ctx.lineTo(sx - 18, 74);
            ctx.closePath();
            ctx.fill();
        }
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('DROGUE', w * 0.5, h * 0.46, w - 72);

        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('CHUTE-01 // PULL', w * 0.5, h * 0.68, w - 72);

        ctx.fillStyle = pal.decalFg;
        ctx.fillRect(46, h - 56, w - 92, 12);
    }, { size: 256, roughness: 0.55, metalness: 0.04, transparent: true });

    const gaugeDecalMat = makeCanvasDecal('mat_pressure_dial', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.46;
        ctx.fillStyle = '#1B2028';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#56A846';
        ctx.lineWidth = 14;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.76, Math.PI * 0.85, Math.PI * 1.65);
        ctx.stroke();

        ctx.strokeStyle = '#E0483E';
        ctx.lineWidth = 14;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.76, Math.PI * 1.65, Math.PI * 2.15);
        ctx.stroke();

        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = 7;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + rad * 0.55, cy - rad * 0.36);
        ctx.stroke();

        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.arc(cx, cy, 14, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#DCE4EC';
        ctx.font = 'bold 24px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('PSI', cx, cy + rad * 0.52, rad * 1.1);
    }, { size: 256, roughness: 0.35, metalness: 0.05, clipCircle: true });

    const altimeterDecalMat = makeCanvasDecal('mat_altimeter_hud', (ctx, w, h) => {
        ctx.fillStyle = '#111922';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.strobe;
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = pal.strobe;
        ctx.font = 'bold 44px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('12.4K', w * 0.5, h * 0.42, w - 28);
        ctx.fillStyle = '#E6ECF2';
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText('AAD ARMED', w * 0.5, h * 0.74, w - 28);
    }, {
        size: 256, roughness: 0.25, metalness: 0.05, transparent: false,
        emissive: pal.strobe, emissiveIntensity: nightMode ? 0.95 : 0.18,
        dayEmissive: pal.strobe, dayEmissiveIntensity: 0.18,
        nightEmissive: pal.strobe, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.rescue_orange;
        if (matByName.mat_pack_fabric) matByName.mat_pack_fabric.color.set(p.fabric);
        if (matByName.mat_pack_trim) matByName.mat_pack_trim.color.set(p.trim);
        if (matByName.mat_chute_canopy) matByName.mat_chute_canopy.color.set(p.canopy);
        if (matByName.mat_hardware_steel) matByName.mat_hardware_steel.color.set(p.steel);
        if (matByName.mat_ripcord_accent) matByName.mat_ripcord_accent.color.set(p.ripcord);
        if (matByName.mat_strobe_core) {
            matByName.mat_strobe_core.color.set(p.strobe);
            setDayEmissive(matByName.mat_strobe_core, p.strobe, 0.25);
            setNightEmissive(matByName.mat_strobe_core, p.strobe, 1.45);
        }
        if (matByName.mat_altimeter_hud) {
            setDayEmissive(matByName.mat_altimeter_hud, p.strobe, 0.18);
            setNightEmissive(matByName.mat_altimeter_hud, p.strobe, 0.95);
        }
    });

    // ---- 1. Back-Mount Harness & Clasp Plate (on animGroup at z = 0) ----
    const mountPlate = markNamedPart(makeMesh(
        'harness_back_plate',
        makeRoundedBox(L.packW * 0.84, L.packH * 0.84, 0.024 * S, 0.010 * S, 2, 2.4),
        matTrim
    ));
    mountPlate.position.set(0, L.swayY + L.bodyCenterLocalY, L.mountZ * 0.65);
    animGroup.add(mountPlate);

    for (const [idx, yOff] of [-0.11 * S, 0, 0.11 * S].entries()) {
        const pad = makeMesh(
            `lumbar_pad_rib_${idx + 1}`,
            makeRoundedBox(L.packW * 0.72, 0.062 * S, 0.016 * S, 0.007 * S, 2, 2.5),
            matTrim
        );
        pad.position.set(0, L.swayY + L.bodyCenterLocalY + yOff, L.mountZ * 0.22);
        animGroup.add(pad);
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? -1 : 1;
        const anchorTop = makeMesh(
            `strap_anchor_top_${side}`,
            makeRoundedBox(0.052 * S, 0.036 * S, 0.028 * S, 0.007 * S, 2, 2.4),
            matSteel
        );
        anchorTop.position.set(sgn * L.strapX, L.swayY + L.packTopLocalY - 0.03 * S, L.mountZ + 0.014 * S);
        animGroup.add(anchorTop);

        const anchorBot = makeMesh(
            `strap_anchor_bot_${side}`,
            makeRoundedBox(0.048 * S, 0.034 * S, 0.026 * S, 0.007 * S, 2, 2.4),
            matSteel
        );
        anchorBot.position.set(sgn * (L.strapX + 0.015 * S), L.swayY + L.packBotLocalY + 0.045 * S, L.mountZ + 0.012 * S);
        animGroup.add(anchorBot);

        if (strapMode === 'worn') {
            const startPt = [sgn * L.strapX, L.swayY + L.packTopLocalY - 0.03 * S, L.mountZ + 0.014 * S];
            const endPt = [sgn * (L.strapX + 0.015 * S), L.swayY + L.packBotLocalY + 0.045 * S, L.mountZ + 0.012 * S];
            const strapGeo = makeTorsoConformedStrap(clr, startPt, endPt, {
                mode: 'over_shoulder',
                strapWidth: 0.042 * S,
                strapThick: 0.010 * S,
                inBackMountSpace: true,
                zeroOrigin: false
            });
            animGroup.add(markNamedPart(makeMesh(`shoulder_harness_${side}`, strapGeo, matTrim)));
        } else {
            const tuckedLoop = makeMesh(
                `tucked_strap_loop_${side}`,
                makeTaperedTube(
                    [
                        [sgn * L.strapX, L.swayY + L.packTopLocalY - 0.035 * S, L.mountZ + 0.016 * S],
                        [sgn * (L.strapX + 0.028 * S), L.swayY + L.bodyCenterLocalY, L.mountZ + 0.006 * S],
                        [sgn * (L.strapX + 0.015 * S), L.swayY + L.packBotLocalY + 0.045 * S, L.mountZ + 0.014 * S]
                    ],
                    [0.014 * S, 0.014 * S, 0.014 * S],
                    10,
                    6,
                    { profile: 'strap', aspect: 0.35 }
                ),
                matTrim
            );
            animGroup.add(tuckedLoop);
        }
    }

    // ---- 2. Main Pack Body (under pack_sway_pivot with strict -4 deg X cap) ----
    const packSwayPivot = markNamedPart(mountPivotAtLocal('pack_sway_pivot', animGroup, [0, L.swayY, L.mountZ], {
        role: 'pack_sway',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-4, 14], z: [-5, 5] }
    }));

    // Main contoured parachute container shell
    const packShell = markNamedPart(makeMesh(
        'pack_main_shell',
        makeRoundedBox(L.packW, L.packH, L.packD, 0.028 * S, { segments: 3, smoothness: 2.35, taper: 0.94, taperAnchor: 'bottom' }),
        matFabric
    ));
    packShell.position.set(0, L.bodyCenterLocalY, L.packMidZ);
    packSwayPivot.add(packShell);

    // Top & bottom protective rubberized bumpers
    const topCap = makeMesh(
        'pack_top_bumper',
        makeRoundedBox(L.packW * 0.92, 0.044 * S, L.packD * 0.88, 0.014 * S, 2, 2.4),
        matTrim
    );
    topCap.position.set(0, L.packTopLocalY - 0.008 * S, L.packMidZ - 0.004 * S);
    packSwayPivot.add(topCap);

    const botCap = makeMesh(
        'pack_bot_bumper',
        makeRoundedBox(L.packW * 0.94, 0.048 * S, L.packD * 0.92, 0.014 * S, 2, 2.4),
        matTrim
    );
    botCap.position.set(0, L.packBotLocalY + 0.010 * S, L.packMidZ);
    packSwayPivot.add(botCap);

    // Horizontal compression webbing straps & chunky quick-release buckles
    for (const [idx, yPos] of [L.packTopLocalY - 0.072 * S, L.packBotLocalY + 0.072 * S].entries()) {
        const band = makeMesh(
            `compression_band_${idx + 1}`,
            makeRoundedBox(L.packW + 0.014 * S, 0.030 * S, L.packD * 0.72, 0.006 * S, 2, 2.2),
            matTrim
        );
        band.position.set(0, yPos, L.packMidZ - 0.016 * S);
        packSwayPivot.add(band);

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? -1 : 1;
            const buckle = makeMesh(
                `side_buckle_${idx + 1}_${side}`,
                makeRoundedBox(0.016 * S, 0.036 * S, 0.040 * S, 0.005 * S, 2, 2.4),
                matSteel
            );
            buckle.position.set(sgn * (L.packHalfW + 0.005 * S), yPos, L.packMidZ - 0.010 * S);
            packSwayPivot.add(buckle);
        }
    }

    // ---- 3. Recessed Drogue Chute Bay + Packed Canopy Bundle ----
    const chuteBay = markNamedPart(makeMesh(
        'drogue_chute_bay',
        makeRecessedPanel(L.bayW, L.bayH, L.bayD, 0.022 * S, L.bayD * 0.74, 0.008 * S, { upAxis: '+z' }),
        matTrim
    ));
    chuteBay.position.set(0, L.bayCenterLocalY, L.packFrontZ - L.bayD * 0.38);
    packSwayPivot.add(chuteBay);

    // Packed drogue canopy cushion folds inside bay
    const chuteBundle = markNamedPart(makeMesh(
        'drogue_canopy_bundle',
        makeSmoothBlob(0.072 * S, { wSeg: 14, hSeg: 10, amp: 0.08, freq: 3.2, scaleX: 1.35, scaleY: 1.45, scaleZ: 0.52, seed: 41 }),
        matCanopy
    ));
    chuteBundle.position.set(0, L.bayCenterLocalY - 0.010 * S, L.packFrontZ - 0.026 * S);
    packSwayPivot.add(chuteBundle);

    // Crossed elastic retention bands holding the packed drogue chute
    for (const [idx, rotZ] of [0.58, -0.58].entries()) {
        const tieBand = makeMesh(
            `chute_retention_strap_${idx + 1}`,
            makeRoundedBox(L.bayW * 0.86, 0.016 * S, 0.010 * S, 0.003 * S, 2, 2.2),
            matRipcord
        );
        tieBand.position.set(0, L.bayCenterLocalY - 0.008 * S, L.packFrontZ - 0.002 * S + idx * 0.004 * S);
        tieBand.rotation.z = rotZ;
        packSwayPivot.add(tieBand);
    }

    // Pilot chute spring coil & brass extractor cap inside upper bay
    const springRing = makeMesh(
        'pilot_chute_spring',
        new THREE.TorusGeometry(0.036 * S, 0.006 * S, 8, 16),
        matSteel
    );
    springRing.position.set(0, L.bayCenterLocalY + 0.048 * S, L.packFrontZ - 0.010 * S);
    packSwayPivot.add(springRing);

    const extractorCap = makeMesh(
        'pilot_extractor_cap',
        makeLatheProfile([[0, 0], [0.026 * S, 0], [0.028 * S, 0.010 * S], [0.018 * S, 0.018 * S], [0, 0.018 * S]], 12),
        matBrass
    );
    extractorCap.rotation.x = Math.PI * 0.5;
    extractorCap.position.set(0, L.bayCenterLocalY + 0.048 * S, L.packFrontZ - 0.014 * S);
    packSwayPivot.add(extractorCap);

    // ---- 4. Articulated Hinged Deployment Flap (flap_lid_pivot) ----
    const flapLidPivot = markNamedPart(mountPivotAtLocal('flap_lid_pivot', packSwayPivot, [0, L.bayTopLocalY + 0.006 * S, L.packFrontZ + 0.008 * S], {
        role: 'chute_flap_hinge',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-90, 0] },
        defaultOpenRatio: openAmount
    }));

    const flapLidOffset = makeOffsetGroup(flapLidPivot, 'flap_lid_offset', {
        rot: [-openAmount * (Math.PI * 0.46), 0, 0]
    });

    // Twin hinge knuckles bridging pack housing to flap
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? -1 : 1;
        const knuckle = makeMesh(
            `flap_hinge_knuckle_${side}`,
            makeRoundedBox(0.036 * S, 0.022 * S, 0.032 * S, 0.007 * S, 2, 2.4),
            matSteel
        );
        knuckle.position.set(sgn * (L.bayW * 0.34), 0, -0.004 * S);
        flapLidOffset.add(knuckle);
    }

    const flapPanel = markNamedPart(makeMesh(
        'drogue_flap_cover',
        makeRoundedBox(L.bayW + 0.028 * S, L.bayH + 0.024 * S, L.flapThick, 0.010 * S, 2, 2.4),
        matFabric
    ));
    flapPanel.position.set(0, -(L.bayH * 0.5 + 0.006 * S), L.flapThick * 0.55);
    flapLidOffset.add(flapPanel);

    // Chunky brass latch pin & pull tab at bottom edge of flap
    const flapLatch = makeMesh(
        'flap_pin_latch',
        makeRoundedBox(0.068 * S, 0.028 * S, 0.020 * S, 0.006 * S, 2, 2.4),
        matBrass
    );
    flapLatch.position.set(0, -(L.bayH + 0.006 * S), L.flapThick + 0.004 * S);
    flapLidOffset.add(flapLatch);

    const flapRivetOffsets = [
        [-L.bayW * 0.42, -0.028 * S],
        [L.bayW * 0.42, -0.028 * S],
        [-L.bayW * 0.42, -(L.bayH - 0.018 * S)],
        [L.bayW * 0.42, -(L.bayH - 0.018 * S)]
    ];
    for (const [idx, [rx, ry]] of flapRivetOffsets.entries()) {
        const rivet = makeMesh(`flap_rivet_${idx + 1}`, new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.008 * S, 8), matBrass);
        rivet.rotation.x = Math.PI * 0.5;
        rivet.position.set(rx, ry, L.flapThick + 0.002 * S);
        flapLidOffset.add(rivet);
    }

    mountSurfaceDecal('drogue_flap_decal', flapPanel, flapDecalMat, [L.bayW * 0.78, L.bayH * 0.62], {
        face: '+z',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        parent: flapLidOffset
    });

    // ---- 5. Asymmetric Left Flank (-X): CO2 / Nitrogen Drogue Launch Bottle & Pressure Gauge ----
    const bottleGroup = makeGroup('co2_bottle_assembly');
    bottleGroup.position.set(-(L.packHalfW + L.rBottle * 0.85), L.bodyCenterLocalY + 0.01 * S, L.packMidZ);
    packSwayPivot.add(bottleGroup);

    const bottleProfile = [
        [0, -L.bottleH * 0.5],
        [L.rBottle * 0.78, -L.bottleH * 0.5],
        [L.rBottle, -L.bottleH * 0.42],
        [L.rBottle, L.bottleH * 0.30],
        [L.rBottle * 0.52, L.bottleH * 0.45],
        [L.rBottle * 0.44, L.bottleH * 0.52],
        [0, L.bottleH * 0.52]
    ];
    const co2Bottle = markNamedPart(makeMesh('co2_pressure_bottle', makeLatheProfile(bottleProfile, 16), matSteel));
    bottleGroup.add(co2Bottle);

    const valveHead = makeMesh(
        'co2_brass_regulator',
        makeLatheProfile([[0, 0], [0.020 * S, 0], [0.022 * S, 0.028 * S], [0.014 * S, 0.036 * S], [0, 0.036 * S]], 12),
        matBrass
    );
    valveHead.position.set(0, L.bottleH * 0.50, 0);
    bottleGroup.add(valveHead);

    // Circular pressure dial housing on outward-facing side of regulator
    const gaugeBody = makeMesh(
        'co2_pressure_gauge',
        makeLatheProfile([[0, -0.008 * S], [0.022 * S, -0.008 * S], [0.022 * S, 0.008 * S], [0, 0.008 * S]], 14),
        matTrim
    );
    gaugeBody.rotation.x = Math.PI * 0.5;
    gaugeBody.position.set(-0.004 * S, L.bottleH * 0.54, 0.022 * S);
    bottleGroup.add(gaugeBody);

    mountSurfaceDecal('co2_gauge_face', gaugeBody, gaugeDecalMat, [0.038 * S, 0.038 * S], {
        face: '+y',
        shape: 'circle',
        surfaceOffset: 0.004,
        parent: bottleGroup
    });

    // Twin mounting clamps bridging bottle cleanly into pack shell
    for (const [idx, cy] of [-0.055 * S, 0.055 * S].entries()) {
        const clampBar = makeMesh(
            `bottle_clamp_${idx + 1}`,
            makeRoundedBox(L.rBottle * 2.25, 0.024 * S, L.rBottle * 2.15, 0.006 * S, 2, 2.3),
            matTrim
        );
        clampBar.position.set(0.012 * S, cy, 0);
        bottleGroup.add(clampBar);
    }

    // Braided pressure hose routing from regulator into upper pack manifold
    const pressureHose = makeMesh(
        'co2_pressure_hose',
        makeTaperedTube(
            [
                [-(L.packHalfW + L.rBottle * 0.85), L.bodyCenterLocalY + L.bottleH * 0.56, L.packMidZ],
                [-(L.packHalfW + 0.015 * S), L.packTopLocalY + 0.022 * S, L.packMidZ - 0.010 * S],
                [-(L.packHalfW * 0.55), L.packTopLocalY - 0.010 * S, L.packMidZ - 0.015 * S]
            ],
            [0.011 * S, 0.010 * S, 0.011 * S],
            12,
            8
        ),
        matTrim
    );
    packSwayPivot.add(pressureHose);

    // ---- 6. Asymmetric Right Flank (+X): Ripcord D-Ring Handle + AAD Altimeter Pod ----
    const ripcordHousing = makeMesh(
        'ripcord_conduit_housing',
        makeRoundedBox(0.032 * S, 0.058 * S, 0.044 * S, 0.008 * S, 2, 2.4),
        matTrim
    );
    ripcordHousing.position.set(L.packHalfW + 0.008 * S, L.ripcordLocalY + 0.022 * S, L.packMidZ + 0.010 * S);
    packSwayPivot.add(ripcordHousing);

    const ripcordPivot = markNamedPart(mountPivotAtLocal('ripcord_pivot', packSwayPivot, [L.packHalfW + 0.016 * S, L.ripcordLocalY, L.packMidZ + 0.010 * S], {
        role: 'ripcord_pull',
        kind: 'prismatic_slide',
        axes: ['y'],
        limitsMeters: { y: [-0.075 * S, 0] },
        defaultOpenRatio: openAmount
    }));
    const ripcordOffset = makeOffsetGroup(ripcordPivot, 'ripcord_offset', {
        pos: [0, -openAmount * 0.052 * S, 0]
    });

    const ripcordCable = makeStrutBetween(
        'ripcord_steel_cable',
        [0, 0.036 * S, 0],
        [0, -0.020 * S, 0],
        0.005 * S,
        matSteel,
        { parent: ripcordOffset, embed: 0.006 * S }
    );
    ripcordOffset.add(ripcordCable);

    const ripcordHandle = markNamedPart(makeMesh(
        'ripcord_d_ring',
        makeTaperedTube(
            [
                [0, -0.018 * S, 0],
                [0.028 * S, -0.024 * S, 0.024 * S],
                [0.032 * S, -0.068 * S, 0.026 * S],
                [0.028 * S, -0.076 * S, -0.024 * S],
                [0.004 * S, -0.024 * S, -0.018 * S],
                [0, -0.018 * S, 0]
            ],
            0.010 * S,
            16,
            8
        ),
        matRipcord
    ));
    ripcordOffset.add(ripcordHandle);

    // Digital AAD Altimeter Pod below ripcord on right flank
    const altimeterPod = markNamedPart(makeMesh(
        'aad_altimeter_pod',
        makeRoundedBox(0.034 * S, 0.115 * S, 0.088 * S, 0.009 * S, 2, 2.4),
        matTrim
    ));
    altimeterPod.position.set(L.packHalfW + 0.010 * S, L.altimeterLocalY, L.packMidZ);
    packSwayPivot.add(altimeterPod);

    mountSurfaceDecal('altimeter_screen_decal', altimeterPod, altimeterDecalMat, [0.064 * S, 0.076 * S], {
        face: '+x',
        surfaceOffset: 0.004,
        parent: packSwayPivot
    });

    const altGlass = makeMesh(
        'altimeter_lens_glass',
        makeRoundedBox(0.006 * S, 0.080 * S, 0.068 * S, 0.002 * S, 1, 2.2),
        matGlass,
        false
    );
    altGlass.position.set(L.packHalfW + 0.031 * S, L.altimeterLocalY, L.packMidZ);
    packSwayPivot.add(altGlass);

    const telemetryAnt = makeMesh(
        'aad_telemetry_antenna',
        makeTaperedTube(
            [
                [L.packHalfW + 0.012 * S, L.altimeterLocalY + 0.050 * S, L.packMidZ - 0.026 * S],
                [L.packHalfW + 0.018 * S, L.altimeterLocalY + 0.145 * S, L.packMidZ - 0.034 * S]
            ],
            [0.006 * S, 0.003 * S],
            8,
            6
        ),
        matSteel
    );
    packSwayPivot.add(telemetryAnt);

    // ---- 7. Top Deck: Riser D-Rings + Optional Horizontal Drogue Launch Canister & Strobe ----
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? -1 : 1;
        const riserMount = makeMesh(
            `riser_shackle_${side}`,
            makeRoundedBox(0.036 * S, 0.030 * S, 0.034 * S, 0.007 * S, 2, 2.4),
            matBrass
        );
        riserMount.position.set(sgn * (L.packHalfW * 0.72), L.packTopLocalY + 0.012 * S, L.packMidZ - 0.024 * S);
        packSwayPivot.add(riserMount);

        const riserRing = makeMesh(
            `riser_d_ring_${side}`,
            new THREE.TorusGeometry(L.rRing, 0.0055 * S, 8, 14),
            matSteel
        );
        riserRing.position.set(sgn * (L.packHalfW * 0.72), L.packTopLocalY + 0.034 * S, L.packMidZ - 0.024 * S);
        packSwayPivot.add(riserRing);
    }

    if (hasReserveCanister) {
        const canisterZ = L.packMidZ - 0.018 * S;
        const canisterY = L.packTopLocalY + L.rCanister + 0.016 * S;
        const canProf = [
            [0, -L.canisterLen * 0.5],
            [L.rCanister * 0.80, -L.canisterLen * 0.5],
            [L.rCanister, -L.canisterLen * 0.42],
            [L.rCanister, L.canisterLen * 0.42],
            [L.rCanister * 0.80, L.canisterLen * 0.5],
            [0, L.canisterLen * 0.5]
        ];
        const drogueCanister = markNamedPart(makeMesh('reserve_drogue_canister', makeLatheProfile(canProf, 16), matFabric));
        drogueCanister.rotation.z = -Math.PI * 0.5;
        drogueCanister.position.set(0, canisterY, canisterZ);
        packSwayPivot.add(drogueCanister);

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? -1 : 1;
            const saddle = makeMesh(
                `canister_saddle_${side}`,
                makeRoundedBox(0.032 * S, L.rCanister * 2.15, L.rCanister * 2.18, 0.007 * S, 2, 2.4),
                matTrim
            );
            saddle.position.set(sgn * (L.canisterLen * 0.28), canisterY - 0.006 * S, canisterZ);
            packSwayPivot.add(saddle);
        }

        // Localized strobe beacon dome on top center of canister
        const strobeBase = makeMesh(
            'strobe_beacon_base',
            makeLatheProfile([[0, 0], [L.rStrobe * 1.22, 0], [L.rStrobe * 1.10, 0.014 * S], [0, 0.014 * S]], 12),
            matTrim
        );
        strobeBase.position.set(0, canisterY + L.rCanister - 0.004 * S, canisterZ);
        packSwayPivot.add(strobeBase);

        const strobeCore = markNamedPart(makeMesh(
            'strobe_beacon_core',
            new THREE.SphereGeometry(L.rStrobe * 0.68, 12, 10),
            matStrobe,
            false
        ));
        strobeCore.position.set(0, canisterY + L.rCanister + 0.016 * S, canisterZ);
        packSwayPivot.add(strobeCore);

        const strobeDome = makeMesh(
            'strobe_beacon_glass',
            new THREE.SphereGeometry(L.rStrobe * 0.96, 12, 10),
            matGlass,
            false
        );
        strobeDome.position.set(0, canisterY + L.rCanister + 0.016 * S, canisterZ);
        packSwayPivot.add(strobeDome);

        addCollider({
            name: 'col_drogue_canister',
            type: 'box',
            parentNode: packSwayPivot,
            center: [0, canisterY, canisterZ],
            halfExtents: [L.canisterLen * 0.52, L.rCanister * 1.25, L.rCanister * 1.15],
            layer: 'equipment'
        });
    } else {
        // Low-profile top grab handle + compact status LED
        const grabHandle = markNamedPart(makeMesh(
            'top_grab_handle',
            makeTaperedTube(
                [
                    [-0.085 * S, L.packTopLocalY + 0.006 * S, L.packMidZ - 0.014 * S],
                    [-0.065 * S, L.packTopLocalY + 0.044 * S, L.packMidZ - 0.014 * S],
                    [0.065 * S, L.packTopLocalY + 0.044 * S, L.packMidZ - 0.014 * S],
                    [0.085 * S, L.packTopLocalY + 0.006 * S, L.packMidZ - 0.014 * S]
                ],
                0.011 * S,
                14,
                8
            ),
            matTrim
        ));
        packSwayPivot.add(grabHandle);

        const compactLed = makeMesh(
            'compact_status_led',
            new THREE.SphereGeometry(0.014 * S, 10, 8),
            matStrobe,
            false
        );
        compactLed.position.set(0, L.packTopLocalY + 0.016 * S, L.packMidZ + 0.022 * S);
        packSwayPivot.add(compactLed);
    }

    // ---- 8. Sockets & Analytical Colliders ----
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'backpack' });
    addSocket('drogue_exit_fx', packSwayPivot, [0, L.bayCenterLocalY, L.packFrontZ + 0.024 * S], [0, 0, 0], {
        accepts: ['vfx_thruster', 'vfx_trail']
    });
    addSocket('top_stack', packSwayPivot, [0, L.packTopLocalY + (hasReserveCanister ? L.rCanister * 2 + 0.04 * S : 0.048 * S), L.packMidZ - 0.014 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    addCollider({
        name: 'col_pack_main',
        type: 'box',
        parentNode: packSwayPivot,
        center: [0, L.bodyCenterLocalY, L.packMidZ],
        halfExtents: [L.packHalfW + 0.055 * S, L.packHalfH + 0.02 * S, L.packD * 0.56],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_flap_lid',
        type: 'box',
        parentNode: flapLidOffset,
        center: [0, -(L.bayH * 0.5 + 0.006 * S), L.flapThick * 0.55],
        halfExtents: [L.bayW * 0.54, L.bayH * 0.54, L.flapThick * 0.75],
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