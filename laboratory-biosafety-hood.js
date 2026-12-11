// Asset: laboratory_biosafety_hood | Pack: science_edu | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'laboratory_biosafety_hood',
    name: 'Laboratory Biosafety Hood',
    pack: 'science_edu',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.9, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['precision_instruments', 'sliding_sash_shield', 'filtration_vents'],
    sceneTags: ['laboratory', 'biosafety', 'scientific', 'sterile', 'cleanroom', 'hazard'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'clinical_sterile', options: ['clinical_sterile', 'containment_hazard', 'military_viral'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        sashHeightRatio: { type: 'number', group: 'proportion', default: 0.40, min: 0.05, max: 0.95, step: 0.05 },
        hasSideMonitors: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Sterile Lab White', values: { colorway: 'clinical_sterile', accentColor: '', sashHeightRatio: 0.40, hasSideMonitors: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Min Containment Cell', values: { colorway: 'containment_hazard', accentColor: '', sashHeightRatio: 0.15, hasSideMonitors: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Viral Suite', values: { colorway: 'military_viral', accentColor: '', sashHeightRatio: 0.75, hasSideMonitors: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Active UV Sterilizer', values: { colorway: 'clinical_sterile', accentColor: '#00E5FF', sashHeightRatio: 0.10, hasSideMonitors: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Full Open Ventilation', values: { colorway: 'containment_hazard', accentColor: '#FF9E2C', sashHeightRatio: 0.90, hasSideMonitors: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_steam_turbine_gear', 'golden_spider_mech', 'golden_patrol_cruiser', 'golden_city_asphalt_road'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, registerJoint,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['clinical_sterile', 'containment_hazard', 'military_viral'], 'clinical_sterile');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const sashHeightRatio = clamp(options.sashHeightRatio, 0.05, 0.95, 0.40);
    const hasSideMonitors = options.hasSideMonitors !== undefined ? Boolean(options.hasSideMonitors) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, sashHeightRatio, hasSideMonitors, nightMode, scale: S });

    const PALETTES = {
        clinical_sterile: { housing: '#EEF5FB', interior: '#3A414A', console: '#2E333B', glow: '#00E5FF' },
        containment_hazard: { housing: '#E2C285', interior: '#2E333B', console: '#20242C', glow: '#FF9E2C' },
        military_viral: { housing: '#3B8C5A', interior: '#1E2229', console: '#14171C', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.clinical_sterile;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        baseW: 1.40 * S, baseH: 0.85 * S, baseD: 0.90 * S,
        hoodW: 1.34 * S, hoodH: 1.15 * S, hoodD: 0.84 * S,
        sashMaxH: 0.72 * S, sashW: 1.24 * S, sashThick: 0.018 * S
    });

    const matHousing = makeMat('mat_hood_housing', 'primary_surface', { color: pal.housing, roughness: 0.35, metalness: 0.08, microKind: 'panel_lines' });
    const matInterior = makeMat('mat_hood_interior', 'secondary_trim', { color: pal.interior, roughness: 0.45, metalness: 0.12 });
    const matConsole = makeMat('mat_hood_console', 'metal_hardware', { color: pal.console, roughness: 0.28, metalness: 0.52 });
    const matGlass = makeMat('mat_hood_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.10, metalness: 0.15, transparent: true, opacity: 0.45 });
    const matGlow = makeMat('mat_hood_light', 'emissive_core', {
        color: glowHex, roughness: 0.15, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.80 : 0.40,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.40, nightEmissive: glowHex, nightEmissiveIntensity: 1.80, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.clinical_sterile;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_hood_housing) matByName.mat_hood_housing.color.set(p.housing);
        if (matByName.mat_hood_interior) matByName.mat_hood_interior.color.set(p.interior);
        if (matByName.mat_hood_console) matByName.mat_hood_console.color.set(p.console);
        if (matByName.mat_hood_light) {
            matByName.mat_hood_light.color.set(g);
            setDayEmissive(matByName.mat_hood_light, g, 0.40);
            setNightEmissive(matByName.mat_hood_light, g, 1.80);
        }
    });

    const supportTable = markNamedPart(makeMesh('hood_support_table', bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.03 * S, 2, 2.5)), matHousing));
    supportTable.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(supportTable);

    const legWidth = 0.09 * S;
    const legGeo = makeRoundedBox(legWidth, L.baseH - 0.06 * S, legWidth, 0.015 * S, 2, 2.55);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const leg = makeMesh(`hood_table_leg_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, legGeo, matConsole);
            leg.position.set(sx * (L.baseW * 0.42), (L.baseH - 0.06 * S) * 0.5, sz * (L.baseD * 0.40));
            supportTable.add(leg);
        }
    }
    legGeo.dispose();

    const hoodHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hoodW, L.hoodH, L.hoodD, 0.04 * S, 2, 2.5));
    const hoodBody = markNamedPart(makeMesh('hood_upper_body', hoodHousingGeo, matHousing));
    hoodBody.position.set(0, L.baseH + L.hoodH * 0.5, 0);
    animGroup.add(hoodBody);

    const interiorPanelGeo = makeRecessedPanel(L.hoodW - 0.08 * S, L.hoodH - 0.16 * S, L.hoodD - 0.06 * S, 0.03 * S, L.hoodD - 0.12 * S, 0.015 * S, { upAxis: '+y', face: '+z' });
    const interiorBay = makeMesh('hood_sterile_interior', interiorPanelGeo, matInterior);
    interiorBay.position.set(0, -0.04 * S, 0.04 * S);
    hoodBody.add(interiorBay);
    interiorPanelGeo.dispose();

    const ventLatheGeo = makeLatheProfile([[0, 0], [0.06 * S, 0], [0.06 * S, 0.012 * S], [0.05 * S, 0.02 * S], [0, 0.02 * S]], 10);
    for (const sx of [-0.35, 0, 0.35]) {
        const vent = makeMesh(`hood_exhaust_vent_${sx < 0 ? 'l' : sx > 0 ? 'r' : 'c'}`, ventLatheGeo, matConsole);
        vent.position.set(sx * S, L.hoodH * 0.5 - 0.01 * S, 0);
        hoodBody.add(vent);
    }
    ventLatheGeo.dispose();

    const controlSashSlideY = (sashHeightRatio - 0.40) * L.sashMaxH;

    const sashPivot = markNamedPart(mountPivotAtLocal('sash_pivot', hoodBody, [0, -L.hoodH * 0.42, L.hoodD * 0.48], {
        role: 'drawer_slide',
        kind: 'prismatic_slide',
        axes: ['y'],
        limitsMeters: { y: [-L.sashMaxH * 0.4, L.sashMaxH * 0.5] },
        defaultOpenRatio: sashHeightRatio
    }));

    const sashOffset = makeOffsetGroup(sashPivot, 'sash_offset', [0, 0, 0], [0, controlSashSlideY, 0]);

    const sashFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sashW, L.sashMaxH, L.sashThick, 0.015 * S, 2, 2.5));
    const sashFrame = makeMesh('hood_sash_frame', sashFrameGeo, matConsole);
    sashFrame.position.set(0, L.sashMaxH * 0.5, 0);
    sashOffset.add(sashFrame);

    const sashGlassGeo = makeRoundedBox(L.sashW - 0.06 * S, L.sashMaxH - 0.06 * S, L.sashThick * 0.5, 0.01 * S, 1, 2.5);
    const sashGlass = makeMesh('hood_sash_glass', sashGlassGeo, matGlass, false);
    sashGlass.position.set(0, L.sashMaxH * 0.5, 0);
    sashOffset.add(sashGlass);

    const sashHandleGeo = makeRoundedBox(0.40 * S, 0.03 * S, 0.03 * S, 0.008 * S, 1, 2.6);
    const sashHandle = makeMesh('hood_sash_handle', sashHandleGeo, matConsole);
    sashHandle.position.set(0, 0.04 * S, L.sashThick);
    sashOffset.add(sashHandle);

    const interiorGlowLightGeo = makeRoundedBox(L.hoodW - 0.18 * S, 0.025 * S, 0.03 * S, 0.005 * S, 1, 2.5);
    const uvSterilizerLight = makeMesh('hood_uv_sterilizer_tube', interiorGlowLightGeo, matGlow, false);
    uvSterilizerLight.position.set(0, L.hoodH * 0.40, -L.hoodD * 0.28);
    hoodBody.add(uvSterilizerLight);

    const bioDecalMat = makeCanvasDecal('mat_hood_biodecal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.console;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.38, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.08, 0, Math.PI * 2); ctx2d.fill();
        for (let a = 0; a < 3; a++) {
            const rad = (a * Math.PI * 2) / 3 - Math.PI * 0.5;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5 + Math.cos(rad) * w * 0.18, h * 0.5 + Math.sin(rad) * h * 0.18, w * 0.14, 0, Math.PI * 2);
            ctx2d.stroke();
        }
    }, { width: 256, height: 256, dayEmissive: glowHex, dayEmissiveIntensity: 0.15, nightEmissive: glowHex, nightEmissiveIntensity: 1.15 });

    mountSurfaceDecal('hood_biological_warning_logo', hoodBody, bioDecalMat, [0.18 * S, 0.18 * S], { face: '+z', offsetUV: [-0.46 * S, 0.36 * S], surfaceOffset: 0.005 * S, parent: animGroup });

    if (hasSideMonitors) {
        const monitorStandGeo = makeRoundedBox(0.04 * S, 0.22 * S, 0.04 * S, 0.01 * S, 1, 2.5);
        const monitorFrameGeo = makeRoundedBox(0.32 * S, 0.22 * S, 0.02 * S, 0.008 * S, 2, 2.55);
        const monitorScreenGeo = makeRoundedBox(0.30 * S, 0.20 * S, 0.005 * S, 0.005 * S, 1, 2.5);

        const screenDecalMat = makeCanvasDecal('mat_hood_telemetry', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#10141C';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#56A846';
            ctx2d.lineWidth = 4;
            ctx2d.beginPath();
            for (let x = 0; x < w; x += 15) {
                const y = h * 0.5 + Math.sin(x * 0.05) * h * 0.25 + (Math.random() - 0.5) * 10;
                if (x === 0) ctx2d.moveTo(x, y); else ctx2d.lineTo(x, y);
            }
            ctx2d.stroke();
            ctx2d.fillStyle = '#EEF5FB';
            ctx2d.font = '16px monospace';
            ctx2d.fillText('AIRFLOW: OPTIMAL', 15, 30, w - 30);
            ctx2d.fillText('HEPA: 99.99%', 15, 50, w - 30);
            ctx2d.fillText('PRESSURE: -0.1 Pa', 15, 70, w - 30);
        }, { width: 512, height: 256, transparent: false, dayEmissive: '#3FB950', dayEmissiveIntensity: 0.20, nightEmissive: '#3FB950', nightEmissiveIntensity: 1.05 });

        const monStand = makeMesh('hood_telemetry_mount', monitorStandGeo, matConsole);
        monStand.position.set(L.hoodW * 0.5 + 0.04 * S, -0.15 * S, 0);
        monStand.rotation.z = -0.22;
        monStand.rotation.y = -0.35;
        hoodBody.add(monStand);

        const monFrame = makeMesh('hood_telemetry_monitor_frame', monitorFrameGeo, matConsole);
        monFrame.position.set(0, 0.11 * S, 0.02 * S);
        monStand.add(monFrame);

        const monScreen = makeMesh('hood_telemetry_monitor_screen', monitorScreenGeo, screenDecalMat, false);
        monScreen.position.set(0, 0, 0.012 * S);
        monFrame.add(monScreen);
    }

    addSocket('interior_slot', interiorBay, [0, -0.06 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'tool'] });
    addAutoCollider(animGroup, { name: 'col_biosafety_hood_all', type: 'box', parentNode: animGroup, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}